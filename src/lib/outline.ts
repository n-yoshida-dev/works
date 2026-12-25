// 記事を連載ごとにまとめる処理など、HTML と Markdown 版の両方が使う読み取り（SPEC.md §4：両方が同じデータから作られる）。
// 対象は public-profile の書き方に合わせた最小限の処理で、汎用の Markdown パーサではない。

/** 記事 1 本のうち、連載ごとにまとめるのに要る項目（articles.json の形） */
export interface SeriesArticle {
  title: string;
  url: string;
  publishedAt: string;
  series?: string;
}

/** その作品を扱う記事を、古い順（読む順）に取り出す */
export function articlesOfProject<T extends { data: { publishedAt: string; projects: string[] } }>(
  articles: T[],
  projectId: string,
): T[] {
  return articles
    .filter((a) => a.data.projects.includes(projectId))
    .sort((a, b) => a.data.publishedAt.localeCompare(b.data.publishedAt));
}

/**
 * 記事一覧（/writing・トップの Writing・llms.txt の本数）に載せる記事だけを取り出す。
 * note の記事は、扱う作品の詳細ページにだけ出す（logs/decisions.md 2026-12-25）
 */
export function listedArticles<T extends { data: { platform: string } }>(articles: T[]): T[] {
  return articles.filter((a) => a.data.platform !== 'note');
}

/** 連載の無い記事をまとめる名前 */
const NO_SERIES = 'その他';

/**
 * 連載名から、/writing の連載の見出しに付ける id を作る（連載ごとに直接リンクを貼れるようにするため）。
 * 空白をハイフンにするだけで、日本語はそのまま残す（HTML の id は空白以外の文字を使える）
 */
export function seriesAnchor(series: string): string {
  return `series-${series.trim().replace(/\s+/g, '-')}`;
}

/**
 * 記事を連載（series）ごとにまとめる（/writing と Markdown 版）。連載の中は古い順（読む順）、
 * 連載どうしは最初の記事が古い順（学んだ順。2026-12-22）
 */
export function groupArticlesBySeries<T extends { data: SeriesArticle }>(
  articles: T[],
): Map<string, T[]> {
  // 古い順に見ていくので、Map への登録順がそのまま「最初の記事が古い順」になる
  const groups = new Map<string, T[]>();
  const sorted = [...articles].sort((a, b) => a.data.publishedAt.localeCompare(b.data.publishedAt));
  for (const a of sorted) {
    const key = a.data.series ?? NO_SERIES;
    groups.set(key, [...(groups.get(key) ?? []), a]);
  }
  return groups;
}
