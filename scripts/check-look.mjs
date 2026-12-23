#!/usr/bin/env node
// ビルドしたページが、2026-12-23 に決めた見せ方（文字を減らし、絵と並びで見せる。SPEC.md §4）を守っているかを検査する。
// 目的：作品や記事を足し続けても、一覧に説明文が戻る・絵が空になる・畳んだ本文が開いたまま出る、といった崩れを CI で止める。
// 使い方：node scripts/check-look.mjs [dist ディレクトリ]   崩れていれば exit 1
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { sectionHtml } from './check-home.mjs';

/** 開いた直後に見える文字数の上限（空白を除く）。2026-12-23 の最大は、詳細ページ 362 字・/ask 114 字 */
const MAX_DETAIL = 400;
const MAX_ASK = 150;
/** トップの Ask AI 節の説明の上限。何ができるかを 1 文で言う分 */
const MAX_ASK_LEAD = 40;
/** 一覧の一言と、トップの節の説明の上限。src/content.config.ts の short と同じ */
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
function checkItems(main) {
  const problems = [];
  const items = matches(main, /<li class="index-item"[\s\S]*?<\/li>/g);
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

/** 一覧ページ：作品・仕組みの並びと見出しだけ。ほかの文は置かない */
function checkList(file, page) {
  const main = mainOf(page);
  const problems = checkItems(main);
  // 1 件ずつの並びと見出しを除いて残る文は、説明文が戻ったもの
  const outside = textOf(
    main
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

/** トップの表紙より下：Projects は絵のタイル、Tools と Systems は 1 行 1 件。文は短い 1 行だけにする */
function checkTop(page) {
  const problems = [];
  const layout = { projects: 'index-grid', tools: 'index-rows', systems: 'index-rows' };
  for (const id of ['projects', 'tools', 'systems', 'writing', 'ask']) {
    const html = sectionHtml(page, id);
    if (html === undefined) {
      problems.push(`節 #${id} が無い`);
      continue;
    }
    if (layout[id]) {
      problems.push(...checkItems(html).map((p) => `#${id} の ${p}`));
      if (!html.includes(`class="${layout[id]}"`))
        problems.push(`#${id} の並びが ${layout[id]} でない`);
    }
    // 見出し・並び・記事の図・最新の記事・ボタンとメニュー・「すべて →」・最終確認日を除いて残る文は、節の説明
    const lead = textOf(
      html
        .replace(/<(script|style)[\s>][\s\S]*?<\/\1>/g, '')
        .replace(/<h2[\s\S]*?<\/h2>/g, '')
        .replace(/<[ou]l[\s>][\s\S]*?<\/[ou]l>/g, '')
        .replace(/<div class="series-row series-head"[\s\S]*?<\/div>/, '')
        .replace(/<button[\s\S]*?<\/button>/g, '')
        .replace(/<p class="(?:more-link|latest|meta)"[\s\S]*?<\/p>/g, ''),
    );
    const max = id === 'ask' ? MAX_ASK_LEAD : MAX_SHORT;
    const n = [...lead].length;
    if (n > max)
      problems.push(`#${id} の説明が ${n} 字ある（${max} 字以内）：「${lead.slice(0, 30)}」`);
  }
  for (const link of matches(page, /<a class="link-card"[\s\S]*?<\/a>/g)) {
    const extra = textOf(link.replace(/<span class="link-label">[\s\S]*?<\/span>/, ''));
    if (extra) problems.push(`外部リンクに名前のほかの文がある：「${extra.slice(0, 30)}」`);
  }
  return problems;
}

/** 詳細ページ：本文は畳み、開いた直後の文字を少なく保つ */
function checkDetail(file, page) {
  const problems = [];
  if (!/<details class="more"/.test(mainOf(page)))
    problems.push('本文が「詳しく読む」に畳まれていない');
  // 本文が短いと文字数では気付けないので、開いた details そのものを止める
  if (/<details[^>]*\sopen/.test(mainOf(page))) problems.push('本文が最初から開いている');
  const n = lengthOf(textOf(visibleOf(page)));
  if (n > MAX_DETAIL)
    problems.push(
      `開いた直後の文字が ${n} 字ある（${MAX_DETAIL} 字以内。highlights を短くするか、本文へ移す）`,
    );
  if (file.startsWith('systems/') && !/<svg class="fig"[^>]*>\s*<path/.test(page))
    problems.push('仕組みの絵が無い（src/lib/figures.ts に足す）');
  return problems;
}

/** /writing：公開した月と題名だけ */
function checkWriting(page) {
  const main = mainOf(page);
  const problems = [];
  const items = matches(main, /<li[\s>][\s\S]*?<\/li>/g);
  if (items.length === 0) problems.push('記事が 1 本も並んでいない');
  for (const item of items) {
    const rest = textOf(item.replace(/<time[\s\S]*?<\/time>/, '').replace(/<a[\s\S]*?<\/a>/, ''));
    if (rest) problems.push(`記事の行に月と題名のほかの文がある：「${rest.slice(0, 30)}」`);
  }
  const outside = textOf(
    main.replace(/<li[\s>][\s\S]*?<\/li>/g, '').replace(/<h[12][\s\S]*?<\/h[12]>/g, ''),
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
