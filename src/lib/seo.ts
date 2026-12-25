// 検索エンジン向けの情報（ページの題名・構造化データ・robots.txt）の組み立て。
// 見た目には出ない。astro:content に依存させず、Vitest から直接確かめられるようにしている。

/** パンくずの 1 段。path はサイトの中のパス */
export interface Crumb {
  name: string;
  path: string;
}

/**
 * <title> と OGP の題名。検索結果で名前だけでは何のページか分からないので、一言を添える。
 * 例：「OrgFlow：申請・承認の業務 API — works」
 */
export function pageTitle(siteName: string, title: string, lead?: string): string {
  return `${lead ? `${title}：${lead}` : title} — ${siteName}`;
}

/** サイトの名前を検索エンジンに伝える構造化データ。トップだけに置く */
export function websiteJsonLd(site: URL, name: string, description: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    // 名前が一般的な語で選ばれなかったときの予備。Google の説明にあるとおりドメインを渡す
    alternateName: site.hostname,
    url: new URL('/', site).href,
    description,
    inLanguage: 'ja',
  };
}

/** パンくずの構造化データ。詳細ページの題名の上のパンくずと同じ並びを渡す */
export function breadcrumbJsonLd(site: URL, crumbs: readonly Crumb[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: new URL(c.path, site).href,
    })),
  };
}

/** <script> の中に置く JSON の文字列。中の「<」で script が閉じないように置き換える */
export function jsonLdText(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/** robots.txt の中身。サイトマップは絶対 URL でないと読まれない */
export function robotsTxt(site: URL): string {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${new URL('/sitemap-index.xml', site).href}`,
    '',
    '# AI 向けの索引',
    '# llms.txt: /llms.txt',
    '',
  ].join('\n');
}
