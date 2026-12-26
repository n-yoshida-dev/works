#!/usr/bin/env node
// ビルドしたページが、2026-12-23 に決めた見せ方（文字を減らし、絵と並びで見せる。SPEC.md §4）を守っているかを検査する。
// 目的：作品や記事を足し続けても、一覧に説明文が戻る・絵が空になる・畳んだ本文が開いたまま出る、といった崩れを CI で止める。
// 使い方：node scripts/check-look.mjs [dist ディレクトリ]   崩れていれば exit 1
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

/** 開いた直後に見える文字数の上限（空白を除く）。2026-12-23 の最大は、詳細ページ 362 字・/ask 114 字 */
const MAX_DETAIL = 400;
const MAX_ASK = 150;
/** トップの 1 段に並べる作品と記事の上限。src/pages/index.astro と同じ */
const MAX_SHELF_ITEMS = 10;
const MAX_SHELF_ARTICLES = 4;
/** トップの自己紹介の文字の量 */
const MAX_INTRO = 100;
/** トップの段。この順に並べる */
const SHELVES = ['projects', 'tools', 'systems', 'writing'];
/** 一覧の一言と、トップの段の説明の上限。src/content.config.ts の short と同じ */
const MAX_SHORT = 24;

const LIST_PAGES = ['projects.html', 'tools.html', 'systems.html'];

const textOf = (html) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:#\d+|#x[\da-f]+|\w+);/gi, '-')
    .replace(/\s+/g, ' ')
    .trim();
const lengthOf = (text) => [...text.replace(/\s/g, '')].length;
const mainOf = (page) => page.match(/<main[\s>][\s\S]*?<\/main>/)?.[0] ?? '';
const matches = (html, re) => [...html.matchAll(re)].map((m) => m[0]);

/** 開いた直後に見える本文。畳んだ中身とスクリプトを除く（畳んだ所の見出しと、最初から開いた details は残る） */
function visibleOf(page) {
  return mainOf(page)
    .replace(/<(script|style)[\s>][\s\S]*?<\/\1>/g, '')
    .replace(
      /<details(?![^>]*\sopen)[^>]*>([\s\S]*?)<\/details>/g,
      (_, body) => (body.match(/<summary[\s\S]*?<\/summary>/) ?? [''])[0],
    );
}

/** 作品・仕組みの並び：1 件は絵・題名・一言・状態だけ */
function checkItems(main, itemRe = /<li class="index-item"[\s\S]*?<\/li>/g) {
  const problems = [];
  const items = matches(main, itemRe);
  if (items.length === 0) problems.push('作品が 1 件も並んでいない');
  for (const item of items) {
    const title = textOf(item.match(/<h3[\s\S]*?<\/h3>/)?.[0] ?? '');
    const name = title || '題名の無い 1 件';
    if (!title) problems.push('題名の無い 1 件がある');
    if (!/<svg class="fig"[^>]*>\s*<path/.test(item))
      problems.push(`${name} に絵が無い（src/lib/figures.ts に足す）`);
    const rest = item
      .replace(/<h3[\s\S]*?<\/h3>/, '')
      .replace(/<p class="index-state"[\s\S]*?<\/p>/, '')
      .replace(/<span class="index-go"[\s\S]*?<\/span>/, '');
    const n = [...textOf(rest)].length;
    if (n === 0) problems.push(`${name} に一言が無い`);
    if (n > MAX_SHORT)
      problems.push(
        `${name} の文が ${n} 字ある（題名のほかは ${MAX_SHORT} 字以内の一言だけにする）`,
      );
  }
  return problems;
}

/** 題名の下の「これは何か」の 1 行（src/site.ts の lead）。一覧ページと /writing に 1 つだけ置く */
const LEAD = /<p class="lead"[\s\S]*?<\/p>/;
function checkLead(main) {
  const n = [...textOf(main.match(LEAD)?.[0] ?? '')].length;
  return n === 0 || n > MAX_SHORT ? [`題名の下の説明が ${n} 字ある（1〜${MAX_SHORT} 字）`] : [];
}

/** 一覧ページ：見出し・1 行の説明・作品や仕組みの並びだけ。ほかの文は置かない */
function checkList(file, page) {
  const main = mainOf(page);
  const problems = [...checkLead(main), ...checkItems(main)];
  // 1 件ずつの並びと見出しを除いて残る文は、説明文が戻ったもの
  const outside = textOf(
    main
      .replace(LEAD, '')
      .replace(/<li class="index-item"[\s\S]*?<\/li>/g, '')
      .replace(/<h[12][\s\S]*?<\/h[12]>/g, ''),
  );
  if (outside) problems.push(`見出しと一覧のほかに文がある：「${outside.slice(0, 30)}」`);
  if (file === 'projects.html') {
    if (!main.includes('class="index-grid"')) problems.push('主なプロジェクトが絵のタイルでない');
    if (main.includes('そのほか') && !main.includes('class="index-rows"'))
      problems.push('「そのほか・実験」が 1 行 1 件でない');
  }
  return problems;
}

/** 段に載せきれない件数があれば「すべて見る（n 件）」を置く。件数と並びの数が食い違って見えるため（2026-12-26） */
function checkAll(id, shelf, shown, problems) {
  const total = Number(shelf.match(/<span class="shelf-count"[^>]*>\s*(\d+)/)?.[1] ?? 0);
  const all = textOf(shelf.match(/<p class="shelf-all"[\s\S]*?<\/p>/)?.[0] ?? '');
  if (total > shown && !all.includes(String(total)))
    problems.push(`${id} の段に、残りを見る「すべて見る（${total}）」が無い`);
}

/**
 * トップの表紙より下：Projects・Tools・Systems・Writing を 1 段ずつ、左に件数・名前・一言、右に中身（絵・題名・一言か、記事の題名）を並べる。
 * ほかの文は置かない。1 件を大きく見せると、それだけしか作っていないように見えるので、全部の段と件数を必ず出す
 */
function checkTop(page) {
  const main = mainOf(page);
  const shelfRe = /<section[^>]*class="shelf"[\s\S]*?<\/section>/g;
  const itemRe = /<li class="shelf-item"[\s\S]*?<\/li>/g;
  const articlesRe = /<ul class="shelf-articles"[\s\S]*?<\/ul>/g;
  const problems = [];
  // 表紙のすぐ下の自己紹介（3 行・100 字以内）と代表作（3 件）
  const introRe = /<section[^>]*class="intro"[\s\S]*?<\/section>/;
  const pickRe = /<li class="pick"[\s\S]*?<\/li>/g;
  const intro = main.match(introRe)?.[0] ?? '';
  const introText = intro.match(/<div class="intro-text"[\s\S]*?<\/div>/)?.[0] ?? '';
  const introLength = lengthOf(textOf(introText));
  if (introLength === 0 || introLength > MAX_INTRO || matches(introText, /<p[\s>]/g).length > 3)
    problems.push(`自己紹介が ${introLength} 字ある（1〜${MAX_INTRO} 字、3 行まで）`);
  if (matches(intro, pickRe).length !== 3) problems.push('代表作が 3 件でない');
  problems.push(...checkItems(intro, pickRe).map((p) => `代表作：${p}`));
  if (
    textOf(
      intro
        .replace(introText, '')
        .replace(pickRe, '')
        .replace(/<h2[\s\S]*?<\/h2>/, ''),
    )
  )
    problems.push('自己紹介と代表作のほかに文がある');
  const shelves = matches(main, shelfRe);
  const ids = shelves.map((s) => s.match(/^<section[^>]*\sid="([^"]+)"/)?.[1]);
  if (ids.join() !== SHELVES.join())
    problems.push(`トップの段が ${ids.join('・') || '無い'}（${SHELVES.join('・')} の順に 4 段）`);

  for (const [i, shelf] of shelves.entries()) {
    const id = ids[i];
    if (!/<span class="shelf-count"[^>]*>\s*[1-9]\d*\s*</.test(shelf))
      problems.push(`${id} の段に件数が無い`);
    const lead = textOf(shelf.match(/<p class="shelf-lead"[\s\S]*?<\/p>/)?.[0] ?? '');
    const n = [...lead].length;
    if (n === 0 || n > MAX_SHORT)
      problems.push(`${id} の段の説明が ${n} 字ある（1〜${MAX_SHORT} 字）：「${lead}」`);

    if (id === 'writing') {
      const links = matches(shelf.match(articlesRe)?.[0] ?? '', /<li[\s>]/g).length;
      checkAll(id, shelf, links, problems);
      if (links === 0 || links > MAX_SHELF_ARTICLES)
        problems.push(`記事が ${links} 本並んでいる（1〜${MAX_SHELF_ARTICLES} 本）`);
    } else {
      problems.push(...checkItems(shelf, itemRe).map((p) => `${id} の段：${p}`));
      const count = matches(shelf, itemRe).length;
      checkAll(id, shelf, count, problems);
      if (count > MAX_SHELF_ITEMS)
        problems.push(
          `${id} の段に ${count} 件ある（${MAX_SHELF_ITEMS} 件まで。ほかは一覧ページに任せる）`,
        );
    }
  }

  // 作品・記事の題名・段の件数と説明・外部リンクの名前・見出し・最終確認日を除いて残る文は、説明文が戻ったもの
  const rest = textOf(
    main
      .replace(introRe, '')
      .replace(itemRe, '')
      .replace(articlesRe, (list) => list.replace(/<a[\s\S]*?<\/a>/g, ''))
      .replace(/<span class="(?:shelf-count|link-label)"[\s\S]*?<\/span>/g, '')
      .replace(/<h[12][\s\S]*?<\/h[12]>/g, '')
      .replace(/<p class="(?:shelf-lead|shelf-all|meta)"[\s\S]*?<\/p>/g, ''),
  );
  if (rest) problems.push(`段の中身のほかに文がある：「${rest.slice(0, 30)}」`);
  return problems;
}

/** 詳細ページ：要約・絵・要点を先に見せ、本文は畳み、開いた直後の文字を少なく保つ */
function checkDetail(file, page) {
  const problems = [];
  if (!/<details class="more"/.test(mainOf(page)))
    problems.push('本文が「詳しく読む」に畳まれていない');
  // 本文が短いと文字数では気付けないので、開いた details そのものを止める
  if (/<details[^>]*\sopen/.test(mainOf(page))) problems.push('本文が最初から開いている');
  // 開閉のボタンの中のリンクや見出し名は、押すと移動せずに閉じてしまう（2026-12-26）
  if (matches(mainOf(page), /<summary[\s\S]*?<\/summary>/g).some((s) => /<a[\s>]/.test(s)))
    problems.push('「詳しく読む」のボタンの中にリンクがある（外に置く）');
  const ids = new Set([...page.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const contents = page.match(/<nav class="more-contents"[\s\S]*?<\/nav>/)?.[0] ?? '';
  for (const [, hash] of contents.matchAll(/href="#([^"]*)"/g))
    if (!ids.has(hash)) problems.push(`本文の見出しのリンク #${hash} の行き先が無い`);
  const n = lengthOf(textOf(visibleOf(page)));
  if (n > MAX_DETAIL)
    problems.push(
      `開いた直後の文字が ${n} 字ある（${MAX_DETAIL} 字以内。highlights を短くするか、本文へ移す）`,
    );
  const visible = visibleOf(page);
  if (!textOf(visible.match(/<p class="detail-summary"[\s\S]*?<\/p>/)?.[0] ?? ''))
    problems.push('題名の下に要約が無い（畳んだ中に入れず、最初に見せる）');
  if (!/<ul class="[^"]*\bdetail-highlights\b[^"]*"[^>]*>\s*<li/.test(visible))
    problems.push('要点が無い（highlights を書く）');
  // 線の絵か、説明（alt）と注を添えた実際の画面のどちらかを置く
  if (
    !/<div class="detail-fig"[^>]*>\s*<svg class="fig"[^>]*>\s*<path/.test(visible) &&
    !/<div class="detail-fig"[^>]*>\s*<figure class="detail-screen"[^>]*>\s*<img(?=[^>]*\ssrc="\/screens\/)(?=[^>]*\salt="[^"]+")[^>]*>\s*<figcaption[^>]*>[^<]+</.test(
      visible,
    )
  )
    problems.push('絵が無い（src/lib/figures.ts に足す。画面の写真なら alt と注を付ける）');
  return problems;
}

/** /writing：1 行の説明と、公開した月・題名だけ */
function checkWriting(page) {
  const main = mainOf(page);
  const problems = checkLead(main);
  const items = matches(main, /<li[\s>][\s\S]*?<\/li>/g);
  if (items.length === 0) problems.push('記事が 1 本も並んでいない');
  for (const item of items) {
    const rest = textOf(item.replace(/<time[\s\S]*?<\/time>/, '').replace(/<a[\s\S]*?<\/a>/, ''));
    if (rest) problems.push(`記事の行に月と題名のほかの文がある：「${rest.slice(0, 30)}」`);
  }
  const outside = textOf(
    main
      .replace(LEAD, '')
      .replace(/<li[\s>][\s\S]*?<\/li>/g, '')
      .replace(/<h[12][\s\S]*?<\/h[12]>/g, ''),
  );
  if (outside) problems.push(`見出しと一覧のほかに文がある：「${outside.slice(0, 30)}」`);
  return problems;
}

/**
 * 1 ページを検査して、崩れの説明を返す（空なら合格）
 * @param file dist からの相対パス（区切りは /）
 */
export function checkPage(file, page) {
  const problems = [];
  if (LIST_PAGES.includes(file)) problems.push(...checkList(file, page));
  else if (/^(projects|tools|systems)\//.test(file)) problems.push(...checkDetail(file, page));
  else if (file === 'index.html') problems.push(...checkTop(page));
  else if (file === 'writing.html') problems.push(...checkWriting(page));
  else if (file === 'ask.html') {
    const n = lengthOf(textOf(visibleOf(page)));
    if (n > MAX_ASK)
      problems.push(`開いた直後の文字が ${n} 字ある（${MAX_ASK} 字以内。長い文は畳む）`);
  }
  // 右下の丸い Ask AI ボタンは、行き先の /ask のほかの全ページに置く
  if (file !== 'ask.html' && !/class="[^"]*\bask-fab\b/.test(page))
    problems.push('右下の Ask AI ボタンが無い');
  return problems.map((p) => `${file}：${p}`);
}

/** CSS の決まり：影は右下の Ask AI ボタンだけ、そのボタンは円、グラデーションは使わない（DESIGN.md） */
export function checkCss(css) {
  const problems = [];
  const plain = css.replace(/\/\*[\s\S]*?\*\//g, '');
  if (/gradient\(/.test(plain)) problems.push('グラデーションを使っている');
  const rules = [...plain.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim(), m[2]]);
  for (const [selector, body] of rules)
    if (/(box|text|drop)-shadow/.test(body) && selector !== '.ask-fab')
      problems.push(`${selector} に影がある（影は .ask-fab だけ）`);
  const fab = rules.filter(([s]) => s === '.ask-fab').map(([, b]) => b);
  if (!fab.some((b) => /border-radius:\s*50%/.test(b) && /box-shadow:/.test(b)))
    problems.push('.ask-fab が、影の付いた円でない');
  return problems.map((p) => `global.css：${p}`);
}

// コマンドとして実行されたときだけ検査する（テストから関数を読むときは走らせない）
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dist = process.argv[2] ?? 'dist';
  let files;
  try {
    files = (await readdir(dist, { recursive: true }))
      .map((f) => f.split(path.sep).join('/'))
      .filter((f) => f.endsWith('.html'));
  } catch (error) {
    console.error(`::error::${dist} を読めません（先に npm run build）: ${error.message}`);
    process.exit(1);
  }
  const problems = [];
  // ページの置き場が変わって検査が空振りしたときも止める
  for (const f of [...LIST_PAGES, 'writing.html', 'ask.html', 'index.html'])
    if (!files.includes(f)) problems.push(`${f} が ${dist} に無い`);
  for (const f of files) problems.push(...checkPage(f, await readFile(path.join(dist, f), 'utf8')));
  const css = new URL('../src/styles/global.css', import.meta.url);
  problems.push(...checkCss(await readFile(css, 'utf8')));
  if (problems.length > 0) {
    for (const p of problems) console.error(`::error::${p}`);
    process.exit(1);
  }
  console.log(`見せ方の検査: 問題なし（${files.length} ページ）`);
}
