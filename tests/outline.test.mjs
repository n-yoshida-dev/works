// HTML と Markdown 版が使う読み取り処理（src/lib/outline.ts）を確かめる。
// 連載の見出しの id（seriesAnchor）・記事を連載ごとにまとめる並び（groupArticlesBySeries）。
import { describe, it, expect } from 'vitest';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  articlesOfProject,
  groupArticlesBySeries,
  listedArticles,
  seriesAnchor,
} from '../src/lib/outline.ts';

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

describe('作品ごとの記事', () => {
  it('その作品を扱う記事だけを、古い順に取り出す', () => {
    const article = (title, publishedAt, projects) => ({ data: { title, publishedAt, projects } });
    const list = articlesOfProject(
      [
        article('新しい', '2026-02-01', ['a', 'b']),
        article('別の作品', '2026-01-15', ['b']),
        article('古い', '2026-01-01', ['a']),
        article('作品なし', '2026-01-20', []),
      ],
      'a',
    );
    expect(list.map((x) => x.data.title)).toEqual(['古い', '新しい']);
  });
});

describe('記事一覧に載せる記事', () => {
  it('note の記事だけを外し、並びは変えない', () => {
    const list = listedArticles(
      ['qiita', 'note', 'zenn'].map((platform) => ({ data: { platform } })),
    );
    expect(list.map((a) => a.data.platform)).toEqual(['qiita', 'zenn']);
  });
});
