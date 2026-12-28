// 作品の要約に添える文言と、llms.txt の作品の行の組み立て。
// astro:content に依存させないことで、Vitest から直接読み込んで確かめられるようにしている。

/** コードを AI が書いた作品（frontmatter の vibeCoding: true）に添える、分担の 1 行。表示する場所はどこもこの文言を使う */
export const AI_CODED_NOTE = '何を作るかと仕様は自分で決め、コードは AI が書いた';

/** 作品ごとの分担（frontmatter の roles）。記録で確かめられる作品だけが持つ */
export interface Roles {
  decided: string;
  ai: string;
  checked: string;
}

/** 分担を、画面と Markdown 版で同じ見出し・同じ順に並べる */
export function roleRows(roles: Roles): { label: string; text: string }[] {
  return [
    { label: '自分で決めたこと', text: roles.decided },
    { label: 'AI に任せたこと', text: roles.ai },
    { label: '自分で確かめたこと', text: roles.checked },
  ];
}

/**
 * 訪問者に見せてよいリポジトリの URL。Private のリポジトリは開くと GitHub の 404 になるので出さない
 * （載せるのは存在と目的まで）。frontmatter の repo は検算（T11 の check:repos）のために残す
 */
export function publicRepoUrl(d: { visibility: string; repo?: string }): string | undefined {
  return d.visibility === 'private' ? undefined : d.repo;
}

/** 作品の詳細ページのパス（拡張子なし）。tool は /tools、system は /systems、app は /projects の下に置く */
export function projectPath(id: string, d: { kind: 'app' | 'tool' | 'system' }): string {
  const dir = { app: 'projects', tool: 'tools', system: 'systems' }[d.kind];
  return `/${dir}/${id}`;
}

/** llms.txt の作品の行に出す要約。コードを AI が書いた作品には分担の 1 行を、公開サイトのある作品にはその URL を続ける */
export function projectIndexSummary(d: {
  summary: string;
  vibeCoding: boolean;
  site?: string;
}): string {
  const summary = d.vibeCoding ? `${d.summary}${AI_CODED_NOTE}。` : d.summary;
  return d.site ? `${summary} Live site: ${d.site}` : summary;
}
