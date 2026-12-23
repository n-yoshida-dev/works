// ビルド後のトップの検査（scripts/check-home.mjs）が、3 点の節の欠けや空を見逃さないことを確かめる。
// 実際の dist/index.html への検査は CI のビルドの後に走る（この単体テストはビルド前に走るため、作り物の HTML で規則だけを見る）
import { describe, it, expect } from 'vitest';
import { checkHome, sectionHtml } from '../scripts/check-home.mjs';

/** 3 点を持つトップの HTML。引数で中身を差し替える */
function page({ about, projects, systems } = {}) {
  return `<section id="about">${about ?? '<h1>works</h1><p class="lead" data-astro-cid-x>Naoki Yoshida / n-yoshida-dev</p>'}</section>
  <main>
    <section id="projects"><h2>Projects</h2>${projects ?? '<li class="shelf-item">OrgFlow</li>'}</section>
    <section id="systems">${systems ?? '<a href="/systems">Systems</a><p class="shelf-lead">開発の進め方</p>'}</section>
  </main>`;
}

describe('トップの 3 点の検査', () => {
  it('3 つに中身があれば合格', () => {
    expect(checkHome(page())).toEqual([]);
  });

  it('段が無い・作品が無い・持ち主の行が無いと、それぞれ指摘する', () => {
    expect(checkHome(page().replace('id="systems"', 'id="other"'))).toEqual([
      '「どう開発しているか」の節 #systems がトップに無い',
    ]);
    expect(checkHome(page({ projects: '<p>準備中</p>' }))).toEqual([
      '「何を作ったか」の節 #projects に 作品 1 件以上 が無い',
    ]);
    expect(checkHome(page({ systems: '<a href="/systems">Systems</a>' }))).toEqual([
      '「どう開発しているか」の節 #systems に 説明と /systems へのリンク が無い',
    ]);
    expect(checkHome(page({ about: '<h1>N</h1>' }))).toEqual([
      '「何の人か」の節 #about に 名前（h1）と持ち主の行 が無い',
    ]);
  });

  it('範囲はその節の終わりまでで、隣の段を数えない', () => {
    expect(sectionHtml(page({ projects: '' }), 'projects')).not.toContain('Systems');
    expect(sectionHtml(page(), 'systems')).not.toContain('OrgFlow');
  });
});
