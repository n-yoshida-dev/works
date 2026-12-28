// public-profile/ 配下の Markdown / JSON を「型付きのデータ」として読み込む定義。
// ここで決めた frontmatter の形（スキーマ）に合わないファイルはビルドが失敗するので、
// 書き間違いをビルド時に見つけられる。
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { ICON_NAMES } from './lib/icons';

/** 掲載する repo の公開状態。Private でも「存在と目的」は載せる（中身は載せない） */
const visibility = z.enum(['public', 'private', 'archived']);

/**
 * 見た人が使える物か。リポジトリの公開状態（visibility）とは別に持つ（非公開でも、公開サイトを誰でも使える作品があるため）。
 * anyone は誰でも使える、read は誰でも読める読み物、self は自分用（見られるだけの物も含む）、study は学習用
 */
const audience = z.enum(['anyone', 'read', 'self', 'study']);

/** 関わり方。「何を作ったか」より「何を担ったか」を示すために持つ */
const projectStatus = z.enum(['active', 'paused', 'done', 'archived']);

/**
 * 作品の種類。app は使うもの（Projects に出す）、tool は開発に入れて使う部品（Tools に出す。プラグイン・テンプレートなど）、system はアプリの形をしていない、作業を回す仕組み（Systems に出す）。
 * 型を分けずに 1 つのコレクションで持ち、一覧と URL だけを分ける（logs/decisions.md 2026-10-20「Systems を独立した節として残す」）
 */
const projectKind = z.enum(['app', 'tool', 'system']);

/** 詳細ページの絵の下に出す要点。1 行 1 項目で 3 つまで。本文に書いてある事実だけから作る。本文は畳むので、どの作品・仕組みにも書く */
const detailHighlights = z.array(z.string()).min(1).max(3);

/** トップ・一覧ページ・詳細ページの題名の下に出す短い一言（SPEC.md §4）。名詞か言い切りで 24 字以内 */
const shortLine = z
  .string()
  .max(24, { error: 'short は 24 字以内にする（一覧の題名の下に出す一言）' })
  .refine((s) => !s.includes('。'), { error: 'short に句点「。」を含めない' });

/** 自作アプリ・リポジトリ（Projects ページと Tools ページ。kind で分ける） */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './public-profile/projects' }),
  schema: z.object({
    title: z.string(),
    /** 作品の種類。書かなければ app（Projects に出す） */
    kind: projectKind.default('app'),
    /** トップ・一覧ページ・詳細ページの題名の下に出す短い一言 */
    short: shortLine,
    /** 要約。詳細ページの題名のすぐ下・Markdown 版・llms.txt に出す 1〜2 文。開いた人が最初に読むので、初めて見る人に分かる言葉で書く */
    summary: z.string(),
    repo: z.url().optional(),
    /** 公開サイトがあれば */
    site: z.url().optional(),
    visibility,
    audience,
    status: projectStatus,
    /** 例：2026-03 〜 */
    period: z.string().optional(),
    /** 主要技術。羅列ではなく「このプロジェクトで実際に使ったもの」だけ */
    stack: z.array(z.string()).default([]),
    /** true なら一覧の上段（主要プロジェクト）に出す。false は「Other」にまとめる */
    featured: z.boolean().default(false),
    /**
     * true ならコードを AI が書いた作品。詳細ページ・Markdown 版・llms.txt に、自分と AI の分担を同じ 1 行で出す（logs/decisions.md 2026-12-23）。
     * roles を書いた作品では、詳細ページと Markdown 版はこの 1 行の代わりに roles を出す
     */
    vibeCoding: z.boolean().default(false),
    /** 実際の画面の写真か、架空のデータで作った見本。詳細ページで線の絵の代わりに出す。見本なら note に見本だと書く（README「コンテンツの更新」） */
    screen: z
      .object({
        /** public/ からのパス */
        src: z.string().startsWith('/screens/'),
        alt: z.string(),
        /** 写真の下に添える 1 行。何のデータの画面かを書く */
        note: z.string(),
      })
      .optional(),
    /** 要点を確かめられる記録（判断・コード・テスト）へのリンク。要点のすぐ下に出す。行番号がずれないよう、コミットを固定した URL を書く */
    evidence: z
      .array(z.object({ label: z.string().max(5), text: z.string().max(30), url: z.url() }))
      .min(1)
      .max(3)
      .optional(),
    /** 作品ごとの分担。開発の記録で確かめられることだけを書き、確かめられない作品には書かない */
    roles: z
      .object({
        /** 自分で決めたこと */
        decided: z.string(),
        /** AI に任せたこと */
        ai: z.string(),
        /** 自分で確かめたこと。機械の検査は含めない */
        checked: z.string(),
      })
      .optional(),
    /** 並び順。小さいほど先 */
    order: z.number().default(100),
    /** 関連する Systems の slug */
    systems: z.array(z.string()).default([]),
    highlights: detailHighlights,
  }),
});

/** 開発・学習・生活改善の仕組み（Systems ページ） */
const systems = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './public-profile/systems' }),
  schema: z.object({
    title: z.string(),
    /** トップ・一覧ページ・詳細ページの題名の下に出す短い一言 */
    short: shortLine,
    /** 要約。詳細ページの題名のすぐ下・Markdown 版・llms.txt に出す 1〜2 文。開いた人が最初に読むので、初めて見る人に分かる言葉で書く */
    summary: z.string(),
    order: z.number().default(100),
    /** この仕組みを構成する repo / サービス。Projects の slug か、外部名 */
    components: z.array(z.string()).default([]),
    highlights: detailHighlights,
  }),
});

/** public-profile 直下の 1 ファイル 1 ページ（今は profile.md だけ） */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './public-profile' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** 「最終確認日」。作っているものの状況は日付付きでないと誤読される。YAML は日付を Date として読むので文字列に揃える */
    updated: z
      .union([z.date(), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)])
      .transform((v) => (typeof v === 'string' ? v : v.toISOString().slice(0, 10))),
    /** profile.md だけが持つ。外部リンクの一覧。トップではアイコンと名前だけを出し、note は Markdown 版と llms.txt に出す */
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.url(),
          note: z.string().optional(),
          /** トップの名前に添える線のアイコン（ロゴではない汎用の形。src/components/Icon.astro）。無ければ出さない */
          icon: z.enum(ICON_NAMES).optional(),
        }),
      )
      .optional(),
    /** profile.md だけが持つ。トップの表紙のすぐ下に出す自己紹介。1 文 1 行で 3 行まで。何を作る人かだけを書く */
    intro: z.array(z.string()).max(3).optional(),
    /** profile.md だけが持つ。自己紹介の横に出す代表作。Projects・Tools・Systems の slug を 3 つまで */
    picks: z.array(z.string()).max(3).optional(),
  }),
});

/** 記事。Writing ページに載せる技術記事と、作品のページにだけ出す note の記事（platform: note は projects が必須。tests で確かめる）。手で書く JSON で、Qiita との食い違いは npm run check:articles で確かめる */
const articles = defineCollection({
  loader: file('./public-profile/articles.json'),
  schema: z.object({
    title: z.string(),
    url: z.url(),
    platform: z.enum(['qiita', 'zenn', 'note', 'blog', 'other']),
    publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    tags: z.array(z.string()).default([]),
    /** 記事群のまとまり（連載名）。一覧で見出しにする */
    series: z.string().optional(),
    summary: z.string().optional(),
    /** この記事が扱う作品（projects の slug）。書くと、その作品の詳細ページと Markdown 版に記事へのリンクが出る */
    projects: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, systems, pages, articles };
