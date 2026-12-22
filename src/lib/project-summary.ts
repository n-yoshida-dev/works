// 作品の要約に添える文言と、llms.txt の作品の行の組み立て。
// astro:content に依存させないことで、Vitest から直接読み込んで確かめられるようにしている。

/** コードを AI が書いた作品（frontmatter の vibeCoding: true）に添える備考。表示する場所はどこもこの文言を使う */
export const VIBE_CODING_NOTE = '※バイブコーディング（コードは AI が書いた）';

/**
 * 訪問者に見せてよいリポジトリの URL。Private のリポジトリは開くと GitHub の 404 になるので出さない
 * （載せるのは存在と目的まで）。frontmatter の repo は検算（T11 の check:repos）のために残す
 */
export function publicRepoUrl(d: { visibility: string; repo?: string }): string | undefined {
  return d.visibility === 'private' ? undefined : d.repo;
}

/** 作品の詳細ページのパス（拡張子なし）。tool は /tools、app は /projects の下に置く */
export function projectPath(id: string, d: { kind: 'app' | 'tool' }): string {
  return `/${d.kind === 'tool' ? 'tools' : 'projects'}/${id}`;
}

/** 一覧のカードに出す技術タグの上限 */
export const CARD_STACK_MAX = 5;

/**
 * 一覧のカードに出す技術タグ。詳細ページのある作品は先頭の 5 個までにし、全部は詳細ページで見せる。
 * 詳細ページの無い作品は、ほかに見せる所が無いので全部出す（2026-12-22。SPEC.md §4）
 */
export function cardStack(stack: string[], hasDetail: boolean): string[] {
  return hasDetail ? stack.slice(0, CARD_STACK_MAX) : stack;
}

/** llms.txt の作品の行に出す要約。コードを AI が書いた作品には備考を、公開サイトのある作品にはその URL を続ける */
export function projectIndexSummary(d: {
  summary: string;
  vibeCoding: boolean;
  site?: string;
}): string {
  const summary = d.vibeCoding ? `${d.summary}${VIBE_CODING_NOTE}` : d.summary;
  return d.site ? `${summary} Live site: ${d.site}` : summary;
}
