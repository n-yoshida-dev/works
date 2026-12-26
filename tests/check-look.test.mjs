// ビルド後の見せ方の検査（scripts/check-look.mjs）が、崩れを見逃さないことを確かめる。
// 実際の dist への検査は CI のビルドの後に走る（この単体テストは作り物の HTML で規則だけを見る）
import { describe, it, expect } from 'vitest';
import { checkPage, checkCss } from '../scripts/check-look.mjs';

const FAB = '<button class="ask-trigger ask-fab">Ask<br>AI</button>';
const FIG = '<svg class="fig" viewBox="0 0 96 64"><path d="M0 0"></path></svg>';
const item = ({ fig = FIG, short = '申請・承認の業務 API', extra = '' } = {}) =>
  `<li class="index-item">${fig}<div class="index-text"><h3><a href="/x">OrgFlow</a></h3><p>${short}</p>${extra}</div><p class="index-state"><span>自分用</span></p><span class="index-go">→</span></li>`;
/** 題名の下の「これは何か」の 1 行 */
const LEAD = '<p class="lead">生活や学習のアプリ</p>';
const projects = (first = item(), rows = 'index-rows', extra = '', lead = LEAD) =>
  `<main><h1>Projects</h1>${lead}${extra}<h2>主なプロジェクト</h2><ul class="index-grid">${first}</ul><h2>そのほか・実験</h2><ul class="${rows}">${item()}</ul></main>${FAB}`;
/** 詳細ページの上の部分：要約・絵・要点 */
const HEAD = `<p class="detail-summary">要約</p><div class="detail-fig">${FIG}</div><ul class="highlights detail-highlights"><li>要点</li></ul>`;
const detail = (
  before,
  details = '<details class="more"><summary>詳しく読む</summary>',
  head = HEAD,
) => `<main><h1>x</h1>${head}<p>${before}</p>${details}${'本'.repeat(2000)}</details></main>${FAB}`;

describe('一覧ページ', () => {
  it('絵・題名・一言・状態だけなら合格', () => {
    expect(checkPage('projects.html', projects())).toEqual([]);
  });
  it('絵が空・一言が長い・文が増えた・一言が無いと指摘する', () => {
    const bad = (o) => checkPage('projects.html', projects(item(o))).join();
    expect(bad({ fig: '<svg class="fig"></svg>' })).toContain('OrgFlow に絵が無い');
    expect(bad({ short: 'あ'.repeat(25) })).toContain('25 字ある');
    expect(bad({ extra: '<p>技術は Java と Spring Boot です</p>' })).toContain('一言だけにする');
    expect(bad({ short: '' })).toContain('一言が無い');
  });
  it('ページの説明文が戻る・「そのほか」がタイルに戻ると指摘する', () => {
    expect(checkPage('projects.html', projects(item(), 'index-rows', '<p>説明</p>'))).toEqual([
      'projects.html：見出しと一覧のほかに文がある：「説明」',
    ]);
    expect(checkPage('projects.html', projects(item(), 'index-grid'))).toEqual([
      'projects.html：「そのほか・実験」が 1 行 1 件でない',
    ]);
  });
  it('題名の下の 1 行の説明が無い・長いと指摘する', () => {
    const lead = (html) => checkPage('projects.html', projects(item(), 'index-rows', '', html));
    expect(lead('').join()).toContain('題名の下の説明が 0 字');
    expect(lead(`<p class="lead">${'あ'.repeat(25)}</p>`).join()).toContain('25 字');
  });
  it('1 件も並んでいなければ指摘する', () => {
    expect(checkPage('tools.html', `<main><h1>Tools</h1>${LEAD}</main>${FAB}`)).toHaveLength(1);
  });
});

describe('詳細ページと /ask', () => {
  it('畳んだ本文は数えず、見えている文字だけを数える', () => {
    expect(checkPage('projects/a.html', detail('短い'))).toEqual([]);
    expect(checkPage('projects/a.html', detail('あ'.repeat(401))).join()).toContain('開いた直後');
  });
  it('本文が最初から開いている・畳まれていないと指摘する', () => {
    const open = detail('短い', '<details class="more" open><summary>詳しく読む</summary>');
    expect(checkPage('systems/a.html', open).join()).toContain('開いた直後');
    const shortOpen = `<main>${HEAD}<details class="more" open>短い本文</details></main>${FAB}`;
    expect(checkPage('tools/a.html', shortOpen)).toEqual([
      'tools/a.html：本文が最初から開いている',
    ]);
    expect(checkPage('tools/a.html', `<main><p>本文</p></main>${FAB}`).join()).toContain(
      '畳まれて',
    );
  });
  it('畳んだ所の見出し（詳しく読む）は見えている文字に数える', () => {
    // 題名 1 字 + 要約と要点 4 字 + 本文 390 字 + 見出し 5 字 = 400 字
    expect(checkPage('projects/a.html', detail('あ'.repeat(390)))).toEqual([]);
    expect(checkPage('projects/a.html', detail('あ'.repeat(391)))).toHaveLength(1);
  });
  it('見出しのリンクが開閉のボタンの中にある・行き先が無いと指摘する', () => {
    const inside = '<details class="more"><summary>詳しく読む<a href="#x">x</a></summary>';
    expect(checkPage('projects/a.html', detail('短い', inside)).join()).toContain('ボタンの中に');
    const nav = (id) =>
      `<nav class="more-contents"><a href="#a">課題</a></nav><details class="more"><summary>詳しく読む</summary><h2 id="${id}">課題</h2>`;
    expect(checkPage('projects/a.html', detail('短い', nav('a')))).toEqual([]);
    expect(checkPage('projects/a.html', detail('短い', nav('b'))).join()).toContain('行き先が無い');
  });
  it('要約・絵・要点が、見える所に無いと指摘する', () => {
    const without = (part) =>
      checkPage('tools/a.html', detail('短い', undefined, HEAD.replace(part, ''))).join();
    expect(without('要約')).toContain('題名の下に要約が無い');
    expect(without(FIG)).toContain('絵が無い');
    expect(without('<li>要点</li>')).toContain('要点が無い');
    // 要約を畳んだ中に入れたものも、最初には見えないので指摘する
    const folded = detail('短い', `<details class="more"><summary>詳しく読む</summary>${HEAD}`, '');
    expect(checkPage('tools/a.html', folded).join()).toContain('題名の下に要約が無い');
  });
  it('絵の代わりの画面の写真は、説明と注があれば合格', () => {
    const withScreen = (img, note = '架空の見本') =>
      checkPage(
        'projects/a.html',
        detail(
          '短い',
          undefined,
          HEAD.replace(
            FIG,
            `<figure class="detail-screen">${img}<figcaption>${note}</figcaption></figure>`,
          ),
        ),
      ).join();
    expect(withScreen('<img src="/screens/a.png" alt="画面">')).toBe('');
    expect(withScreen('<img src="/screens/a.png" alt="">')).toContain('絵が無い');
    expect(withScreen('<img src="/screens/a.png" alt="画面">', '')).toContain('絵が無い');
  });
  it('/ask の文が長いと指摘し、ボタンが無いことは指摘しない', () => {
    expect(checkPage('ask.html', '<main><p>短い</p></main>')).toEqual([]);
    expect(checkPage('ask.html', `<main><p>${'あ'.repeat(151)}</p></main>`)).toHaveLength(1);
  });
});

describe('/writing とボタン', () => {
  const row = (extra = '') =>
    `<main><h1>Writing</h1>${LEAD}<ul><li><time>2026-03</time><a href="x">題名</a>${extra}</li></ul></main>${FAB}`;
  it('月と題名のほかの文を指摘する', () => {
    expect(checkPage('writing.html', row())).toEqual([]);
    expect(checkPage('writing.html', row('<p>要約</p>'))).toHaveLength(1);
  });
  it('右下のボタンが無いと指摘する', () => {
    expect(checkPage('404.html', '<main></main>')).toEqual([
      '404.html：右下の Ask AI ボタンが無い',
    ]);
  });
});

describe('トップの表紙より下', () => {
  const tile = ({ fig = FIG, short = '申請・承認の業務 API', extra = '' } = {}) =>
    `<li class="shelf-item">${fig}<h3><a href="/x">OrgFlow</a></h3><p>${short}</p>${extra}</li>`;
  const pick = tile().replace('shelf-item', 'pick');
  const article = '<li><a href="https://example.com">題名</a></li>';
  const shelf = (
    id,
    body,
    { lead = '短い説明', count = String(body.split('<li').length - 1) } = {},
  ) =>
    `<section id="${id}" class="shelf"><div class="shelf-head"><span class="shelf-count">${count}</span><h2><a href="/${id}">${id}<span>→</span></a></h2><p class="shelf-lead">${lead}</p></div>${body}</section>`;
  const top = ({
    tiles = tile(),
    head,
    articles = article,
    extra = '',
    ids = ['tools', 'systems'],
    intro = '<p>自己紹介</p>',
    picks = 3,
  } = {}) =>
    `<main><section id="intro" class="intro"><div class="intro-text">${intro}</div><div><h2>代表作</h2><ul class="picks">${pick.repeat(picks)}</ul></div></section>${shelf('projects', `<ul class="shelf-items">${tiles}</ul>`, head)}${ids.map((id) => shelf(id, `<ul class="shelf-items">${tile()}</ul>`)).join('')}${shelf('writing', `<ul class="shelf-articles">${articles}</ul>`)}${extra}<a class="link-card"><span class="link-label">GitHub</span></a><p class="meta">最終確認日: 2026-12-23</p></main>${FAB}`;
  const check = (o) => checkPage('index.html', top(o)).join();

  it('4 段に、上限までの作品と記事だけなら合格', () => {
    const full = { tiles: tile().repeat(10), articles: article.repeat(4) };
    expect(checkPage('index.html', top(full))).toEqual([]);
  });
  it('自己紹介が無い・長い、代表作が 3 件でないと指摘する', () => {
    expect(check({ intro: '' })).toContain('自己紹介が 0 字');
    expect(check({ intro: `<p>${'あ'.repeat(101)}</p>` })).toContain('自己紹介が 101 字');
    expect(check({ picks: 2 })).toContain('代表作が 3 件でない');
  });
  it('作品の絵が無い・一言が長い・文が増えたと指摘する', () => {
    expect(check({ tiles: tile({ fig: '' }) })).toContain('OrgFlow に絵が無い');
    expect(check({ tiles: tile({ short: 'あ'.repeat(25) }) })).toContain('25 字ある');
    expect(check({ tiles: tile({ extra: '<p>技術は Java と Spring Boot です</p>' }) })).toContain(
      '一言だけにする',
    );
  });
  it('1 段の作品や記事が多すぎる・無いと指摘する', () => {
    expect(check({ tiles: tile().repeat(11) })).toContain('11 件ある（10 件まで');
    expect(check({ tiles: '' })).toContain('1 件も並んでいない');
    expect(check({ articles: article.repeat(5) })).toContain('記事が 5 本');
    expect(check({ articles: '' })).toContain('記事が 0 本');
  });
  it('段が減る・件数が消える・説明が長いと指摘する', () => {
    expect(check({ ids: ['tools'] })).toContain('トップの段が projects・tools・writing');
    expect(check({ head: { count: '' } })).toContain('projects の段に件数が無い');
    expect(check({ head: { lead: 'あ'.repeat(25) } })).toContain('説明が 25 字');
  });
  it('並べきれない件数があるのに「すべて見る」が無い・件数が違うと指摘する', () => {
    const all = (n) =>
      `</ul><p class="shelf-all"><a href="/projects">すべて見る（${n} 件）</a></p><ul>`;
    const head = { count: '12' };
    expect(check({ head })).toContain('「すべて見る（12）」が無い');
    expect(check({ head, tiles: tile() + all(11) })).toContain('「すべて見る（12）」が無い');
    expect(check({ head, tiles: tile() + all(12) })).toBe('');
  });
  it('説明文や、記事の要約が戻ると指摘する', () => {
    expect(check({ extra: '<p>このサイトの説明</p>' })).toContain('段の中身のほかに文がある');
    expect(check({ articles: '<li><a href="x">題名</a><p>要約</p></li>' })).toContain('「要約」');
  });
});

describe('CSS の決まり', () => {
  const fab = '.ask-fab { border-radius: 50%; box-shadow: 0 2px 6px #000; }';
  it('影はボタンだけ・ボタンは円・グラデーションなし', () => {
    expect(checkCss(`/* gradient( */ ${fab}`)).toEqual([]);
    expect(checkCss(`${fab} .card { box-shadow: 0 0 1px #000; }`)).toHaveLength(1);
    expect(checkCss(`${fab} .a { background: linear-gradient(#000, #fff); }`)).toHaveLength(1);
    expect(checkCss('.ask-fab { border-radius: 4px; }')).toHaveLength(1);
  });
});
