// ビルド後の見せ方の検査（scripts/check-look.mjs）が、崩れを見逃さないことを確かめる。
// 実際の dist への検査は CI のビルドの後に走る（この単体テストは作り物の HTML で規則だけを見る）
import { describe, it, expect } from 'vitest';
import { checkPage, checkCss } from '../scripts/check-look.mjs';

const FAB = '<button class="ask-trigger ask-fab">Ask<br>AI</button>';
const FIG = '<svg class="fig" viewBox="0 0 96 64"><path d="M0 0"></path></svg>';
const item = ({ fig = FIG, short = '申請・承認の業務 API', extra = '' } = {}) =>
  `<li class="index-item">${fig}<div class="index-text"><h3><a href="/x">OrgFlow</a></h3><p>${short}</p>${extra}</div><p class="index-state"><span>Private</span></p><span class="index-go">→</span></li>`;
const projects = (first = item(), rows = 'index-rows', lead = '') =>
  `<main><h1>Projects</h1>${lead}<h2>主なプロジェクト</h2><ul class="index-grid">${first}</ul><h2>そのほか・実験</h2><ul class="${rows}">${item()}</ul></main>${FAB}`;
const detail = (before, details = '<details class="more"><summary>詳しく読む</summary>') =>
  `<main><h1>x</h1>${FIG}<p>${before}</p>${details}${'本'.repeat(2000)}</details></main>${FAB}`;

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
  it('1 件も並んでいなければ指摘する', () => {
    expect(checkPage('tools.html', `<main><h1>Tools</h1></main>${FAB}`)).toHaveLength(1);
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
    const shortOpen = `<main><details class="more" open>短い本文</details></main>${FAB}`;
    expect(checkPage('tools/a.html', shortOpen)).toEqual([
      'tools/a.html：本文が最初から開いている',
    ]);
    expect(checkPage('tools/a.html', `<main><p>本文</p></main>${FAB}`).join()).toContain(
      '畳まれて',
    );
  });
  it('畳んだ所の見出し（詳しく読む）は見えている文字に数える', () => {
    // 題名 1 字 + 本文 394 字 + 見出し 5 字 = 400 字
    expect(checkPage('projects/a.html', detail('あ'.repeat(394)))).toEqual([]);
    expect(checkPage('projects/a.html', detail('あ'.repeat(395)))).toHaveLength(1);
  });
  it('/ask の文が長いと指摘し、ボタンが無いことは指摘しない', () => {
    expect(checkPage('ask.html', '<main><p>短い</p></main>')).toEqual([]);
    expect(checkPage('ask.html', `<main><p>${'あ'.repeat(151)}</p></main>`)).toHaveLength(1);
  });
});

describe('/writing とボタン', () => {
  const row = (extra = '') =>
    `<main><h1>Writing</h1><ul><li><time>2026-03</time><a href="x">題名</a>${extra}</li></ul></main>${FAB}`;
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
  const top = ({
    first = item(),
    rows = 'index-rows',
    lead = '短い説明',
    link = '',
    ask = '',
  } = {}) =>
    `<main><a class="link-card" href="x"><span class="link-label">GitHub</span>${link}</a>
    <section id="projects"><h2>Projects</h2><p class="section-lead">${lead}</p><ul class="index-grid">${first}</ul><p class="more-link"><a href="/projects">すべてのプロジェクト →</a></p></section>
    <section id="tools"><h2>Tools</h2><ul class="${rows}">${item()}</ul></section>
    <section id="systems"><h2>Systems</h2><ul class="index-rows">${item()}</ul></section>
    <section id="writing"><h2>Writing</h2><p class="series-key">記事 1 本</p><ol class="series-list"><li>${'連載名'.repeat(20)}</li></ol><p class="latest">${'題'.repeat(60)}</p></section>
    <section id="ask"><h2>Ask AI</h2><p>質問できます。${ask}</p></section></main>${FAB}`;
  const check = (o) => checkPage('index.html', top(o)).join();

  it('絵・短い一言・短い説明だけなら合格（連載名と記事の題名の長さは見ない）', () => {
    expect(checkPage('index.html', top())).toEqual([]);
  });
  it('長い一文・技術などの追加・カードの形に戻ると指摘する', () => {
    expect(check({ first: item({ short: 'あ'.repeat(25) }) })).toContain(
      '#projects の OrgFlow の文が 25',
    );
    expect(check({ first: item({ fig: '' }) })).toContain('絵が無い');
    expect(check({ rows: 'card-grid' })).toContain('#tools の並びが index-rows でない');
  });
  it('節の説明が長い・外部リンクに説明が戻ると指摘する', () => {
    expect(check({ lead: 'あ'.repeat(25) })).toContain('#projects の説明が 25 字');
    expect(check({ ask: 'あ'.repeat(40) })).toContain('#ask の説明が');
    expect(check({ link: '<span>コードの置き場</span>' })).toContain('外部リンクに名前のほか');
  });
  it('節が消えると指摘する', () => {
    expect(checkPage('index.html', top().replace('id="systems"', 'id="x"')).join()).toContain(
      '節 #systems が無い',
    );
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
