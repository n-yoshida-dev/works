// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * サイトの公開 URL。llms.txt や OGP の絶対 URL に使う。
 * 優先順位：SITE_URL（手動指定）→ Vercel が本番ビルド時に渡す URL → ローカル既定値。
 * Vercel が渡すのは、プロジェクトに足した独自ドメイン（n-yoshida.dev）。SITE_URL の設定は要らない。
 */
const site =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:4321');

// https://astro.build/config
export default defineConfig({
  site,
  // 静的出力。サーバー処理は持たない（PLAN.md「やらないこと」）
  output: 'static',
  trailingSlash: 'never',
  build: {
    // /projects/orgflow のような拡張子なしの URL にする（Vercel の cleanUrls と揃える）
    format: 'file',
  },
  // 本文のコード枠はほとんどが流れの図。色付けを使うと、明るい画面でも黒い枠になるので使わず、global.css の pre の色で出す
  markdown: { syntaxHighlight: false },
  integrations: [sitemap()],
});
