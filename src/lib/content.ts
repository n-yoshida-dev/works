// public-profile のデータを取り出す・Markdown 文字列に組み立てる、ページ横断の共通処理。
// ページ側にロジックを持たせず、ここに集めておく（HTML と Markdown 版が同じ取り出し方を使うため）。
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { articlesOfProject, groupArticlesBySeries, listedArticles } from './outline';
import { AI_CODED_NOTE, publicRepoUrl, projectPath, roleRows } from './project-summary';

export type Project = CollectionEntry<'projects'>;
export type System = CollectionEntry<'systems'>;
export type Page = CollectionEntry<'pages'>;
export type Article = CollectionEntry<'articles'>;

/** order の昇順に並べる */
function byOrder<T extends { data: { order: number } }>(a: T, b: T): number {
  return a.data.order - b.data.order;
}

/** Projects に出すもの（kind: app）だけを取り出す。Tools（kind: tool）は getTools */
async function getApps(filter: (p: Project) => boolean): Promise<Project[]> {
  const all = await getCollection('projects', (p) => p.data.kind === 'app' && filter(p));
  return all.sort(byOrder);
}

/** 学習用の作品（audience: study）。作って使うアプリとは目的が違うので、一覧では別の区分にする */
export async function getStudyProjects(): Promise<Project[]> {
  return getApps((p) => p.data.audience === 'study');
}

/** 主要プロジェクト（featured: true。学習用を除く）。order 順 */
export async function getFeaturedProjects(): Promise<Project[]> {
  return getApps((p) => p.data.featured && p.data.audience !== 'study');
}

/** その他・実験（featured: false。学習用を除く）。order 順 */
export async function getOtherProjects(): Promise<Project[]> {
  return getApps((p) => !p.data.featured && p.data.audience !== 'study');
}

/** Tools（kind: tool）。featured の区別はせず、order 順 */
export async function getTools(): Promise<Project[]> {
  const all = await getCollection('projects', (p) => p.data.kind === 'tool');
  return all.sort(byOrder);
}

/** リポジトリを持つ仕組み（kind: system）。Systems に、読み物の仕組み（getSystems）と並べて出す。order 順 */
export async function getSystemProjects(): Promise<Project[]> {
  const all = await getCollection('projects', (p) => p.data.kind === 'system');
  return all.sort(byOrder);
}

/** Systems に出す 1 件。作品と同じ型の物（リポジトリを持つ仕組み）と、読み物の仕組みの 2 種類がある */
export type SystemItem =
  | { type: 'project'; entry: Project; order: number }
  | { type: 'system'; entry: System; order: number };

/** Systems に出す全部を、order の順に混ぜて並べる（一覧・トップ・llms.txt で同じ順にするため） */
export async function getSystemItems(): Promise<SystemItem[]> {
  const projects = (await getSystemProjects()).map((entry): SystemItem => ({
    type: 'project',
    entry,
    order: entry.data.order,
  }));
  const systems = (await getSystems()).map((entry): SystemItem => ({
    type: 'system',
    entry,
    order: entry.data.order,
  }));
  return [...projects, ...systems].sort((a, b) => a.order - b.order);
}

/** 詳細ページを作るか。本文が空でないエントリだけ作る（HTML 版と Markdown 版で同じ条件にする） */
export function hasDetail(p: Project): boolean {
  return (p.body ?? '').trim().length > 0;
}

/** 一覧とトップで、1 件を押したときの行き先。詳細ページの無い作品は、公開サイトかリポジトリへ直接つなぐ。どれも無ければ undefined */
export function projectHref(p: Project): string | undefined {
  return hasDetail(p) ? projectPath(p.id, p.data) : (p.data.site ?? publicRepoUrl(p.data));
}

/** Systems。order 順 */
export async function getSystems(): Promise<System[]> {
  const all = await getCollection('systems');
  return all.sort(byOrder);
}

/** 記事の全部。新しい順。作品の詳細ページで使う（記事一覧には getListedArticles） */
export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('articles');
  return all.sort((a, b) => b.data.publishedAt.localeCompare(a.data.publishedAt));
}

/** 記事一覧に載せる記事（note を除く）。新しい順 */
export async function getListedArticles(): Promise<Article[]> {
  return listedArticles(await getArticles());
}

/** public-profile 直下のページ（今は profile だけ）。無ければビルドを失敗させる（書き忘れを黙って通さない） */
export async function getPage(id: 'profile'): Promise<Page> {
  const entry = await getEntry('pages', id);
  if (!entry) {
    throw new Error(`public-profile/${id}.md が見つかりません`);
  }
  return entry;
}

/** 相対パスをサイトの絶対 URL にする */
export function absoluteUrl(path: string, site: URL | undefined): string {
  return new URL(path, site ?? 'http://localhost:4321').toString();
}

/** 公開状態の日本語ラベル */
export const visibilityLabel: Record<Project['data']['visibility'], string> = {
  public: 'Public',
  private: 'Private',
  archived: 'Archive',
};

/** 見た人が使える物かの札。一覧と詳細ページに出す */
export const audienceLabel: Record<Project['data']['audience'], string> = {
  anyone: '誰でも使える',
  read: '誰でも読める',
  self: '自分用',
  study: '学習用',
};

/** 記事の掲載先の表示名。other は名前を出さない（Writing ページとトップの Writing 節で使う） */
export const platformLabel: Record<Article['data']['platform'], string> = {
  qiita: 'Qiita',
  zenn: 'Zenn',
  note: 'note',
  blog: 'Blog',
  other: '',
};

/** 進行状態の日本語ラベル */
export const statusLabel: Record<Project['data']['status'], string> = {
  active: '進行中',
  paused: '一時停止',
  done: '完了',
  archived: '終了',
};

// 分担の文言・リポジトリの URL の出し分け・詳細ページのパスの正本は project-summary.ts。カードや詳細ページはこれまでどおりここから読む
export { AI_CODED_NOTE, publicRepoUrl, projectPath, roleRows };

// 連載ごとのまとめ方の正本は outline.ts（トップの図と同じ並びにするため）
export { articlesOfProject, groupArticlesBySeries, listedArticles };

/**
 * プロジェクト 1 件を AI が読みやすい Markdown にする。
 * frontmatter の要点を冒頭に箇条書きで出し、本文をそのまま続ける。
 */
export function projectToMarkdown(p: Project, site: URL | undefined, articles: Article[]): string {
  const d = p.data;
  const lines = [
    `# ${d.title}`,
    '',
    d.summary,
    '',
    `- 使える人: ${audienceLabel[d.audience]}`,
    `- リポジトリの公開状態: ${visibilityLabel[d.visibility]}`,
    `- 状態: ${statusLabel[d.status]}`,
  ];
  if (d.period) lines.push(`- 期間: ${d.period}`);
  const repo = publicRepoUrl(d);
  if (repo) lines.push(`- リポジトリ: ${repo}`);
  if (d.site) lines.push(`- サイト: ${d.site}`);
  if (d.stack.length) lines.push(`- 技術: ${d.stack.join(', ')}`);
  if (d.roles) lines.push(...roleRows(d.roles).map((r) => `- ${r.label}: ${r.text}`));
  else if (d.vibeCoding) lines.push(`- 分担: ${AI_CODED_NOTE}`);
  if (d.evidence) lines.push(...d.evidence.map((e) => `- ${e.label}: [${e.text}](${e.url})`));
  if (d.systems.length) {
    lines.push(
      `- 関連する仕組み: ${d.systems.map((s) => absoluteUrl(`/systems/${s}.md`, site)).join(', ')}`,
    );
  }
  lines.push('', p.body ?? '');
  const related = articlesOfProject(articles, p.id);
  if (related.length) {
    lines.push('', '## この作品の記事', '');
    for (const a of related) lines.push(`- ${a.data.publishedAt} [${a.data.title}](${a.data.url})`);
  }
  return lines.join('\n').trimEnd() + '\n';
}

/** Systems 1 件を Markdown にする */
export function systemToMarkdown(s: System): string {
  const d = s.data;
  const lines = [`# ${d.title}`, '', d.summary, ''];
  if (d.components.length) lines.push(`- 構成要素: ${d.components.join(', ')}`, '');
  lines.push(s.body ?? '');
  return lines.join('\n').trimEnd() + '\n';
}

/** public-profile 直下のページ（profile）を Markdown にする */
export function pageToMarkdown(p: Page): string {
  const d = p.data;
  const lines = [`# ${d.title}`, '', d.description, ''];
  // トップの自己紹介（profile.md だけ）。AI にも同じ 3 行を先に読ませる
  if (d.intro?.length) lines.push(...d.intro.map((line) => `- ${line}`), '');
  lines.push(`- 最終確認日: ${d.updated}`);
  if (d.links?.length) {
    lines.push('- リンク:');
    for (const l of d.links) lines.push(`  - ${l.label}: ${l.url}${l.note ? ` — ${l.note}` : ''}`);
  }
  lines.push('', p.body ?? '');
  return lines.join('\n').trimEnd() + '\n';
}

/** 記事一覧を Markdown にする */
export function articlesToMarkdown(articles: Article[]): string {
  const lines = [
    '# Writing',
    '',
    '技術記事の一覧。連載ごとに、読む順（公開日の古い順）に並べている。',
    '',
  ];
  for (const [series, list] of groupArticlesBySeries(articles)) {
    lines.push(`## ${series}`, '');
    for (const a of list) {
      lines.push(`- ${a.data.publishedAt} [${a.data.title}](${a.data.url})`);
    }
    lines.push('');
  }
  return lines.join('\n').trimEnd() + '\n';
}

/** Markdown を返すエンドポイント用のレスポンス */
export function markdownResponse(text: string): Response {
  return new Response(text, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
