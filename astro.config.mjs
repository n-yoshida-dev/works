// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * サイトの公開 URL。llms.txt・canonical・OGP・サイトマップの絶対 URL に使う。
 * 置き場所（Vercel・Cloudflare Workers）が変わっても同じ URL を指すように、ここに書く。
 * 別の URL で確かめたいときだけ、環境変数 SITE_URL で差し替える。
 */
const site = process.env.SITE_URL ?? 'https://n-yoshida.dev';

// https://astro.build/config
export default defineConfig({
  site,
  // 静的出力。サーバー処理は持たない（PLAN.md「やらないこと」）
  output: 'static',
  trailingSlash: 'never',
  build: {
    // /projects/orgflow のような拡張子なしの URL にする（Vercel の cleanUrls・Workers の html_handling と揃える）
    format: 'file',
  },
  // 本文のコード枠はほとんどが流れの図。色付けを使うと、明るい画面でも黒い枠になるので使わず、global.css の pre の色で出す
  markdown: { syntaxHighlight: false },
  integrations: [sitemap()],
});
