// HTML と Markdown 版が使う読み取り処理（src/lib/outline.ts）を確かめる。
// About の要点の Markdown 版（highlightLine）・連載の見出しの id（seriesAnchor）・記事を連載ごとにまとめる並び（groupArticlesBySeries）。
import { describe, it, expect } from 'vitest';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { groupArticlesBySeries, highlightLine, seriesAnchor } from '../src/lib/outline.ts';

describe('About の要点の Markdown 版', () => {
  it('「- 小見出し：見出し。補足」の 1 行になり、補足が無ければ見出しで終わる', () => {
    expect(highlightLine({ label: '何の人か', title: '見出し', detail: '補足' })).toBe(
      '- 何の人か：見出し。補足',
    );
    expect(highlightLine({ label: '何の人か', title: '見出し' })).toBe('- 何の人か：見出し');
  });
});

describe('連載の見出しの id（連載ごとの直接リンクの行き先）', () => {
  it('空白をハイフンにし、前後の空白を落とす。日本語はそのまま残す', () => {
    expect(seriesAnchor('Spring Security と JWT 認証')).toBe('series-Spring-Security-と-JWT-認証');
    expect(seriesAnchor('  マルチテナント ')).toBe('series-マルチテナント');
  });
});

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

describe('/writing の連載の並び', async () => {
  const articles = JSON.parse(
    await readFile(path.join(root, 'public-profile/articles.json'), 'utf8'),
  );
  const groups = groupArticlesBySeries(articles.map((data) => ({ data })));

  it('すべての記事が 1 回ずつ入る', () => {
    expect([...groups.values()].flat()).toHaveLength(articles.length);
  });

  it('連載は最初の記事が古い順で、連載の中も古い順', () => {
    const dates = [...groups.values()].map((list) => list.map((a) => a.data.publishedAt));
    for (const d of dates) expect(d).toEqual([...d].sort());
    const firsts = dates.map((d) => d[0]);
    expect(firsts).toEqual([...firsts].sort());
  });

  it('連載の無い記事は「その他」にまとまる', () => {
    const made = groupArticlesBySeries([
      { data: { title: 'b', url: 'https://example.com/b', publishedAt: '2026-02-10' } },
      {
        data: { title: 'a', url: 'https://example.com/a', publishedAt: '2025-11-03', series: 'S' },
      },
    ]);
    expect([...made.keys()]).toEqual(['S', 'その他']);
  });
});
