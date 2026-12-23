// 一覧ページの絵（src/lib/figures.ts）が、作品・仕組みの全部にあることを確かめる。
// 絵が無くてもビルドは通り、空の枠だけが出るため、足し忘れをここで止める。
import { describe, it, expect } from 'vitest';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FIGURES } from '../src/lib/figures.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public-profile');

describe('一覧ページの絵', () => {
  it('作品・ツール・仕組みと、絵が 1 対 1 で対応する', async () => {
    const files = (
      await Promise.all(['projects', 'systems'].map((d) => readdir(path.join(root, d))))
    ).flat();
    const slugs = files.filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
    expect(Object.keys(FIGURES).sort()).toEqual(slugs.sort());
  });
});
