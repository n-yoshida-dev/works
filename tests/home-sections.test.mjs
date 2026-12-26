// 目次の 6 項目（SPEC.md）が、定義（src/site.ts の SECTIONS）にそろい、行き先のページがあることを確かめる。
// PLAN「誰のためのものか」の 3 点（何の人か・何を作ったか・どう開発しているか）に当たる節が、それぞれ 1 つ以上あることも見る。
import { describe, it, expect } from 'vitest';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SECTIONS, sectionIdForPath, sectionPagePath } from '../src/site.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** SPEC.md の 6 節。この順に並ぶ */
const EXPECTED = ['about', 'projects', 'tools', 'systems', 'writing', 'ask'];

/** PLAN「誰のためのものか」の 3 点と、それを読み取れる節 */
const THREE_POINTS = {
  何の人か: 'about',
  何を作ったか: 'projects',
  どう開発しているか: 'systems',
};

describe('目次の 6 項目', () => {
  it('SECTIONS が SPEC の 6 節をこの順に持つ', () => {
    expect(SECTIONS.map((s) => s.id)).toEqual(EXPECTED);
    for (const s of SECTIONS) {
      expect(s.label.length, `${s.id} の label`).toBeGreaterThan(0);
      // 左の目次の 16rem に、名前と並べて 1 行で収まる長さにする
      expect(s.hint.length, `${s.id} の hint`).toBeGreaterThan(0);
      expect(s.hint.length, `${s.id} の hint`).toBeLessThanOrEqual(8);
    }
  });

  it('トップの段になるのは、説明（lead）と詳しい版のページの両方を持つ 4 項目', () => {
    expect(SECTIONS.filter((s) => s.lead).map((s) => s.id)).toEqual([
      'projects',
      'tools',
      'systems',
      'writing',
    ]);
    for (const s of SECTIONS) expect(Boolean(s.lead), s.id).toBe(Boolean(s.more));
  });

  // ここでは節の定義があることだけを見る。節に中身が出ているかは、ビルドの後に scripts/check-home.mjs（npm run check:home）が見る
  it('3 点（何の人か・何を作ったか・どう開発しているか）に当たる節がある', () => {
    for (const [point, id] of Object.entries(THREE_POINTS)) {
      expect(
        SECTIONS.some((s) => s.id === id),
        `「${point}」の節 ${id}`,
      ).toBe(true);
    }
  });

  it('詳しい版の行き先は既存のページを指す', async () => {
    const pages = path.join(root, 'src/pages');
    for (const s of SECTIONS) {
      if (!s.more) continue;
      const name = s.more.href.slice(1);
      const candidates = [`${name}.astro`, `${name}/index.astro`].map((f) => path.join(pages, f));
      const exists = await Promise.all(
        candidates.map((f) =>
          readFile(f).then(
            () => true,
            () => false,
          ),
        ),
      );
      expect(exists.some(Boolean), `${s.id} の行き先 ${s.more.href} のページ`).toBe(true);
    }
  });

  it('目次は、詳しい版のページに飛ぶ（無い About だけトップの節）', () => {
    expect(SECTIONS.map(sectionPagePath)).toEqual([
      '/#intro',
      '/projects',
      '/tools',
      '/systems',
      '/writing',
      '/ask',
    ]);
  });

  it('詳しい版のページを、その節に対応づける', () => {
    expect(sectionIdForPath('/projects')).toBe('projects');
    expect(sectionIdForPath('/projects/orgflow')).toBe('projects');
    expect(sectionIdForPath('/tools')).toBe('tools');
    expect(sectionIdForPath('/tools/claude-plugins')).toBe('tools');
    expect(sectionIdForPath('/systems/learning-system')).toBe('systems');
    expect(sectionIdForPath('/writing')).toBe('writing');
    expect(sectionIdForPath('/ask')).toBe('ask');
    expect(sectionIdForPath('/')).toBeUndefined();
    expect(sectionIdForPath('/llms.txt')).toBeUndefined();
  });
});
