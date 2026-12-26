// サイト全体で使う定数。ここ以外にサイト名や GitHub アカウントを直書きしない。
import type { IconName } from './lib/icons';

export const SITE = {
  /**
   * サイトの名前。表紙の見出し・左の目次の一番上・llms.txt の見出しに出す。
   * 本名を題名にせず「works」にし、持ち主は表紙の名前の下に小さく添える（2026-10-23 ユーザーがコンペの後に決めた。logs/decisions.md）
   */
  name: 'works',
  /** OGP の site_name */
  title: 'works',
  /** トップの <title>。「works」だけでは検索結果で何のサイトか分からないので、一言を添える */
  homeTitle: 'works — 自作アプリと、AI と開発する道具・仕組みの記録',
  /** 持ち主の名前。表紙の名前の下の行・フッターの著作権表示・AI への依頼文に出す */
  owner: 'Naoki Yoshida',
  // 職種の言葉は入れない。作っているものだけを書く（logs/decisions.md 2026-10-20「About の一言から仕事の年数を外す」）
  description:
    'Personal apps, tools for AI-assisted development, and the systems behind them. 生活や学習で使うアプリと、AI と開発するための道具・仕組み、その記録の技術記事を公開しています。',
  github: 'n-yoshida-dev',
  githubUrl: 'https://github.com/n-yoshida-dev',
  qiitaUrl: 'https://qiita.com/n-yoshida-dev',
  // このサイトのリポジトリへのリンク（repoUrl）は 2026-10-20 に外した。リポジトリを Private にするため、訪問者に 404 を見せない
  locale: 'ja_JP',
} as const;

/**
 * Ask AI（/ask）への入口のボタンの言葉。右下の追従ボタンの読み上げ・/ask の見出しとタブで同じ言葉を使う。
 * このサイトはポートフォリオではないので「portfolio」を使わない（2026-10-14 ユーザーが選択。logs/decisions.md）
 */
export const ASK_BUTTON_LABEL = 'Ask AI about this site';

/**
 * 左の目次の下に並べるリンク（アイコン付き）。2026-10-06 ユーザーが見本 B を選択（logs/decisions.md）：
 * トップの表紙には置かない（ページの終わりに、同じリンクの一覧があるため）。
 * llms.txt は人間には説明なしで伝わらないので、ここには置かず、フッターに説明つきで置く
 */
export const QUICK_LINKS: readonly { label: string; href: string; icon: IconName }[] = [
  { label: 'GitHub', href: SITE.githubUrl, icon: 'code' },
  { label: 'Qiita', href: SITE.qiitaUrl, icon: 'pen' },
] as const;

/** 目次の 1 項目。表紙の目次・左の固定目次・トップの各段を同じ定義から作る */
export interface Section {
  /** 節の名前（`/#about` などの行き先にも使う） */
  id: string;
  /** 目次とトップの段に出す名前 */
  label: string;
  /** 左の目次で名前に添える日本語。英語の名前だけでは違いが分からないため（2026-12-26） */
  hint: string;
  /** 詳しい版のページ。About（表紙そのもの）と Ask AI は持たない */
  more?: { href: string };
  /**
   * トップの各段の件数の下に添える「これは何か」の 1 行（2026-10-22 ユーザーの提案。表紙の要点 3 行の代わり）。
   * 24 字以内・句点なし（2026-12-23。長いと `npm run check:look` が落ちる）。これを持つ節だけがトップの段になる
   */
  lead?: string;
}

/**
 * 目次の 6 項目。この順に並べる（SPEC.md）。
 * Projects は使うもの、Tools は入れるもの、Systems は読むもの（logs/decisions.md 2026-10-20）
 */
export const SECTIONS: readonly Section[] = [
  { id: 'about', label: 'About', hint: '自己紹介' },
  {
    id: 'projects',
    label: 'Projects',
    hint: '作ったもの',
    more: { href: '/projects' },
    lead: '生活や学習のアプリと、AI の事例集',
  },
  {
    id: 'tools',
    label: 'Tools',
    hint: '開発の道具',
    more: { href: '/tools' },
    lead: 'Claude Code の開発道具',
  },
  {
    id: 'systems',
    label: 'Systems',
    hint: '進め方の仕組み',
    more: { href: '/systems' },
    lead: '開発・学習・読書の進め方',
  },
  {
    id: 'writing',
    label: 'Writing',
    hint: '技術記事',
    more: { href: '/writing' },
    lead: '連載している技術記事',
  },
  { id: 'ask', label: 'Ask AI', hint: 'AI に聞く' },
] as const;

/**
 * 目次の行き先。詳しい版のページ（一覧・/ask）がある節はそのページ、無い About はトップの自己紹介にする。
 * パンくずの行き先（一覧）とそろえるため（2026-12-22。SPEC.md §4）
 */
export function sectionPagePath(section: Section): string {
  if (section.id === 'ask') return '/ask';
  // About は、トップの自己紹介へ（表紙には名前しか無いため。2026-12-23）
  if (section.id === 'about') return '/#intro';
  return section.more?.href ?? `/#${section.id}`;
}

/** 現在のパスが属する節の id。詳しい版のページ（/projects など）とその配下を、その節に対応づける */
export function sectionIdForPath(pathname: string): string | undefined {
  const path = pathname.replace(/\/$/, '') || '/';
  if (path === '/ask') return 'ask';
  return SECTIONS.find(
    (s) => s.more && (path === s.more.href || path.startsWith(s.more.href + '/')),
  )?.id;
}

/** 節の「これは何か」の 1 行。一覧ページの題名の下と <title> に添える */
export function sectionLead(id: string): string | undefined {
  return SECTIONS.find((s) => s.id === id)?.lead;
}
