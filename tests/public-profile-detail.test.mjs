// 詳細ページ（Projects / Tools / Systems）の上に出す要約と要点が、どの作品・仕組みにもあることを、元の Markdown の側で確かめる（SPEC.md §4）。
import { describe, it, expect } from 'vitest';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public-profile');

/** frontmatter と本文に分ける（簡易パーサ。先頭の --- で囲んだ形しか使わない） */
async function readEntry(file) {
  const text = await readFile(file, 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file} の frontmatter を読めない`);
  return { frontmatter: m[1], body: m[2].trim() };
}

describe('詳細ページの要約と要点', () => {
  for (const dir of ['projects', 'systems']) {
    it(`${dir} のどれも summary と highlights（1〜3 行）を持つ`, async () => {
      const files = (await readdir(path.join(root, dir))).filter((f) => f.endsWith('.md'));
      expect(files.length).toBeGreaterThan(0);
      for (const f of files) {
        const { frontmatter } = await readEntry(path.join(root, dir, f));
        expect(frontmatter, `${dir}/${f} に summary が無い`).toMatch(/^summary: \S/m);
        const lines = frontmatter.match(/^highlights:\n((?: {2}- .+\n?)+)/m)?.[1] ?? '';
        const count = lines.trim().split('\n').filter(Boolean).length;
        expect(count, `${dir}/${f} の highlights が ${count} 行`).toBeGreaterThan(0);
        expect(count, `${dir}/${f} の highlights が ${count} 行`).toBeLessThanOrEqual(3);
      }
    });
  }
});

describe('コードを AI が書いた作品の印（vibeCoding）', () => {
  it('自分で実装している OrgFlow には付けず、AI が実装した skill-matrix には付ける', async () => {
    const orgflow = await readEntry(path.join(root, 'projects', 'orgflow.md'));
    const skillMatrix = await readEntry(path.join(root, 'projects', 'skill-matrix.md'));
    expect(/^vibeCoding: true$/m.test(orgflow.frontmatter)).toBe(false);
    expect(/^vibeCoding: true$/m.test(skillMatrix.frontmatter)).toBe(true);
  });
});

describe('使える物かの札（audience）', () => {
  it('「誰でも使える」作品は、公開サイトか公開リポジトリを持つ', async () => {
    const dir = path.join(root, 'projects');
    const files = (await readdir(dir)).filter((f) => f.endsWith('.md'));
    const anyone = [];
    for (const f of files) {
      const { frontmatter } = await readEntry(path.join(dir, f));
      if (!/^audience: (anyone|read)$/m.test(frontmatter)) continue;
      anyone.push(f);
      expect(frontmatter, `${f} に、開ける行き先が無い`).toMatch(
        /^(site: \S|visibility: public$)/m,
      );
    }
    expect(anyone.length).toBeGreaterThan(0);
  });
});

describe('要点を確かめられる記録（evidence）', () => {
  it('GitHub のファイルへのリンクは、コミットを固定した URL にする（行番号がずれないように）', async () => {
    const dir = path.join(root, 'projects');
    const urls = [];
    for (const f of (await readdir(dir)).filter((n) => n.endsWith('.md'))) {
      const { frontmatter } = await readEntry(path.join(dir, f));
      const block = frontmatter.match(/^evidence:\n((?: {2,}.+\n?)+)/m)?.[1] ?? '';
      urls.push(...[...block.matchAll(/url: (\S+)/g)].map((m) => m[1]));
    }
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) expect(url).toMatch(/\/blob\/[0-9a-f]{40}\//);
  });
});
