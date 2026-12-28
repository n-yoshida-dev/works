# works

[Yoshida](https://github.com/n-yoshida-dev) の制作活動ハブ。
自作アプリ（Projects）、開発に入れて使う部品（Tools）、AI・GitHub・自作ツールを組み合わせて開発・学習・雑務を回す仕組み（Systems）、技術記事（Writing）を紹介する静的サイト。
AI がこのサイトを調べるための入口（`/llms.txt`、各ページの Markdown 版、Ask AI ページ）も持つ。

公開 URL：https://n-yoshida.dev

## 構成

```text
works/
├── public-profile/          ← 公開してよい情報だけの正本（手動管理の Markdown / JSON）
│   ├── profile.md           ← トップの外部リンクと、Markdown 版に出す自己紹介の本文
│   ├── articles.json        ← Writing（技術記事へのリンク）
│   ├── projects/*.md        ← Projects・Tools と、Systems の一部（kind で分ける）。1 ファイル 1 リポジトリ
│   └── systems/*.md         ← Systems のうち読み物。1 ファイル 1 仕組み
├── src/
│   ├── content.config.ts    ← public-profile の frontmatter の型（ここに合わないとビルドが失敗する）
│   ├── lib/                 ← データ取得・Markdown 変換・Ask AI のプロンプト
│   ├── layouts/ components/ styles/
│   └── pages/               ← ルーティング。*.md.ts と llms*.txt.ts は AI 向けのテキスト出力
├── scripts/
│   ├── check-public-profile.mjs   ← 禁止語スキャン（npm run lint）
│   ├── public-profile-rules.json  ← 禁止語パターンと理由
│   ├── generate-og.mjs            ← OGP 画像の生成（public/og.png）
│   ├── check-home.mjs             ← ビルドしたトップに 3 点が中身つきで出ているかの検査
│   ├── check-look.mjs             ← ビルド後のページが決めた見せ方を守っているか（npm run check:look）
│   ├── check-dist.mjs             ← ビルド後の dist/ 全体の禁止語スキャン（npm run check:dist）
│   ├── check-articles.mjs         ← Qiita と articles.json の突き合わせ（手で回す。CI には入れない）
│   └── check-repos.mjs            ← repo の公開状態と GitHub の突き合わせ（手で回す。CI には入れない）
├── tests/                   ← スキャンの回帰テスト、public-profile の参照整合・詳細ページの本文の長さ・トップの節のテスト
└── .github/workflows/ci.yml
```

技術：[Astro](https://astro.build)（静的出力）+ TypeScript + 素の CSS。ライブラリは最小限にし、JavaScript は Ask AI のプロンプトのコピーだけ。
ホスティングは Cloudflare Workers（2026-12-28 に Vercel から移した）。main へのマージで自動でデプロイされる。

- Cloudflare Workers：`wrangler.jsonc`（`dist/` だけを置く設定と、本番の URL）、`public/_redirects`（前のページの URL からの転送）、`public/_headers`（文字コードとキャッシュ）
- Vercel：`vercel.json`。前の URL（`n-yoshida-works.vercel.app`）からの転送のためだけに残す。プロジェクトを消すと転送が切れる

## ページ

| URL                | 内容                                                                    | Markdown 版           |
| ------------------ | ----------------------------------------------------------------------- | --------------------- |
| `/`                | Home。表紙・Projects・Tools・Systems・Writing の件数と中身を並べた 4 段 | `/profile.md`         |
| `/projects`        | Projects 一覧（`kind: app`）                                            | —                     |
| `/projects/<slug>` | Projects 詳細（本文があるものだけ）                                     | `/projects/<slug>.md` |
| `/tools`           | Tools 一覧（`kind: tool`）                                              | —                     |
| `/tools/<slug>`    | Tools 詳細（本文があるものだけ）                                        | `/tools/<slug>.md`    |
| `/systems`         | Systems 一覧                                                            | —                     |
| `/systems/<slug>`  | Systems 詳細                                                            | `/systems/<slug>.md`  |
| `/writing`         | Writing（技術記事。連載ごと）                                           | `/writing.md`         |
| `/ask`             | Ask AI（プロンプトのコピーと各 AI へのリンク）                          | —                     |
| `/llms.txt`        | AI 向け索引（[llmstxt.org](https://llmstxt.org) 形式）                  | —                     |
| `/llms-full.txt`   | 主要ページの Markdown を 1 ファイルに連結                               | —                     |

## 開発

```bash
npm ci
npm run dev          # http://localhost:4321
npm run build        # dist/ に静的出力
npm run preview      # ビルド結果の確認。AI エージェントから起動すると裏で動き続けるので npx astro preview stop で止める
```

CI と同じ検査をまとめて回す：

```bash
npm run format:check && npm run lint && npm run typecheck && npm run test && npm run build && npm run check:home && npm run check:look && npm run check:dist
```

| コマンド               | 内容                                                                                                                                                                                                                                                                                                                                                                  |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run format:check` | Prettier（`public-profile/` の Markdown は対象外）                                                                                                                                                                                                                                                                                                                    |
| `npm run lint`         | `public-profile/` の禁止語スキャン                                                                                                                                                                                                                                                                                                                                    |
| `npm run typecheck`    | `astro check`（Astro / TypeScript の型検査）                                                                                                                                                                                                                                                                                                                          |
| `npm run test`         | Vitest                                                                                                                                                                                                                                                                                                                                                                |
| `npm run build`        | ビルド。frontmatter が型に合わないとここで失敗する                                                                                                                                                                                                                                                                                                                    |
| `npm run check:home`   | ビルドしたトップに、3 点（何の人か・何を作ったか・どう開発しているか）の節が中身つきで出ているか                                                                                                                                                                                                                                                                      |
| `npm run check:look`   | ビルドしたページが決めた見せ方（SPEC §4）を守っているか：トップの表紙より下は件数と中身を並べた 4 段だけ（作品は 1 段 10 件・記事は 4 本まで）、一覧は絵・題名・24 字以内の一言だけ、詳細ページは要約・絵・要点を先に見せ、本文を畳んで開いた直後 400 字以内、`/writing` は月と題名だけ、右下の丸い Ask AI ボタンが全ページにある、影とグラデーションを増やしていない |
| `npm run check:dist`   | ビルド後の `dist/` 全体に、禁止語と前身のサイトのページ・リポジトリへの参照が無いか                                                                                                                                                                                                                                                                                   |

手で回す検算（外部に問い合わせるので CI には入れない。月 1 回ほど）：

| コマンド                 | 内容                                                                                                                                                                                                                                                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check:articles` | Qiita の記事一覧と `articles.json` を突き合わせ、サイトに無い記事と Qiita から消えた記事を出す。載せるかは人が決めるので、未掲載があっても失敗にしない。サイトの最も古い記事より前に書いた記事は数えない（本数だけ出す）。ユーザー名は `profile.md` の Qiita のリンクから取る |
| `npm run check:repos`    | `projects/*.md` の `repo` と `visibility` を GitHub の実際と突き合わせる。食い違いがあれば失敗する。非公開のリポジトリも見るため、`gh`（GitHub CLI）にログインしておく                                                                                                        |

OGP 画像を作り直すとき：`node scripts/generate-og.mjs`（文言は同スクリプト内）。

## コンテンツの更新

`public-profile/` の編集で完結する。コードを触るのは、作品か仕組みを足すときの絵（`src/lib/figures.ts`）だけ。

### いつ更新するか

更新は「何かを公開したとき」と「月 1 回の点検」の 2 つだけ。見た目は完成とし、気になったときだけ直す（2026-11-15）。

| いつ                                                       | 何を直すか                                                                                                       | 頼み方の例                                           |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Qiita に記事を出した                                       | Writing に 1 本足す（`articles.json`）                                                                           | 「Qiita に〇〇の記事を出したので works に足して」    |
| アプリ・道具・仕組みを公開した                             | Projects・Tools・Systems に 1 件足す                                                                             | 「〇〇を公開したので works に足して」                |
| 作品の状態が変わった（機能が増えた・非公開にした・やめた） | その作品のページ（`visibility`・`status`・本文）                                                                 | 「works の〇〇を今の状態に直して」                   |
| 名前・アカウント・載せるリンクが変わった                   | `profile.md` の `links` と本文                                                                                   | 「works のリンクを直して」                           |
| 月 1 回                                                    | `npm run check:articles`（記事の足し忘れ）・`npm run check:repos`（公開状態の食い違い）・本番をスマホで 1 回開く | 「HANDOFF.md を読んで、works の月 1 回の点検をして」 |

その都度の更新は忘れることがある（2026-11 に Qiita の 3 本が載っていなかった）ので、月 1 回の点検で拾う。

- **プロジェクトを足す**：`public-profile/projects/<slug>.md` を作る。frontmatter の項目は `src/content.config.ts` を参照。
  `kind: tool` にすると Projects ではなく Tools に出る（プラグイン・テンプレートなど、開発に入れて使う部品。省略すると `app`）。
  `kind: system` にすると Systems に出る（アプリの形をしていない、作業を回す仕組みと事例集）。URL も `/systems/<slug>` になる。
  `featured: true` で主要プロジェクト（トップの Projects の段で先に並ぶ）、`false` で 「そのほか・実験」（Tools では使わない）。本文が空なら詳細ページは作られない（一覧だけに出る）。
  `vibeCoding: true` はコードを AI が書いた作品に付ける（詳細ページ・Markdown 版・llms.txt に、自分と AI の分担が 1 行で出る）。
  `roles`（`decided` 自分で決めたこと・`ai` AI に任せたこと・`checked` 自分で確かめたこと）は、作品ごとの分担。書くと、詳細ページと Markdown 版で 1 行の代わりに出る。
  その作品の判断の記録で確かめられることだけを書き、確かめられない作品には書かない。機械の検査は `checked` に入れない。
  `audience` は見た人が使える物か。`anyone`（誰でも使える。公開サイトか公開リポジトリが要る）・`read`（誰でも読める事例集など）・`self`（自分用）・`study`（学習用。Projects の一覧で「学習用」の区分に出る）から選んで必ず書く（無いとビルドが落ちる）。
  `visibility: private` の作品は `repo` を書いても、サイトにはリポジトリへのリンクを出さない（開くと 404 になるため）
- **載せている作品の `kind` を変える・外す**：URL が変わるので、前の URL からの転送を `public/_redirects` と `vercel.json` の両方に足す（食い違うと `npm run test` が落ちる）
- **仕組みを足す**：`public-profile/systems/<slug>.md` を作る。`order` で並び順
- **トップと一覧ページの一言**：`short` に 24 字以内で書く（句点なし。破ると `npm run build` が落ちる）
- **トップと一覧ページの絵**：`src/lib/figures.ts` に、slug を名前にした線の絵を足す（作品か仕組みを足すときだけ。無いと `npm run test` が落ちる）
- **詳細ページの文字の量**：開いた直後に見える文字は 400 字まで（超えると `npm run check:look` が落ちる）。落ちたら上限を上げずに、`highlights` を短くするか本文へ移す
- **要点を確かめられる記録**：`evidence`（3 つまで。無くてよい）に、判断・コード・テストへのリンクを書くと、要点のすぐ下に出る。行番号がずれないよう、コミットを固定した URL（`/blob/<コミット>/…`）にする
- **詳細ページの要約と要点**：`summary`（1〜2 文）は題名のすぐ下、`highlights`（3 行まで）は絵の下に出る。どちらもどの作品・仕組みにも書く（無いと `npm run build` が落ちる）
- **判断と失敗を先に見せる**：`highlights` には、機能の説明より、判断したこと・失敗して直したことを優先して書く。頭に「判断：」「失敗：」を付け、詳しい経緯は本文に書く
- **自己紹介と代表作**：`profile.md` の `intro`（3 行・100 字まで）と `picks`（作品か仕組みの slug を 3 つ）。トップの表紙のすぐ下に出る
- **画面の写真**：`screen`（`src`・`alt`・`note`）を書くと、詳細ページで線の絵の代わりに出る。写真は `public/screens/` に置く。実際の画面を出せない作品は、`scripts/screens/<slug>.html` に架空のデータの見本を作り、幅 720px・2 倍の細かさで撮って webp にし、`note` に見本だと書く。
  架空のデータの画面か、人のデータが出ない画面だけを使う。自分の理解度・資格・金額・家族の写真が写る画面は使わない。`note` に架空のデータだと書く（人のデータが出ない画面なら、何の画面かだけを書く）
- **記事を足す**：`public-profile/articles.json` に 1 要素足す。`series` で連載ごとにまとまる。
  作品を扱う記事なら `projects` にその作品の slug を書く（例：`"projects": ["orgflow"]`）。その作品の詳細ページと Markdown 版に「この作品の記事」として出る。
  無い作品の slug を書くと `npm run test` が落ちる。
  note の記事は `platform` を `note` にし、`projects` を必ず書く。作品のページにだけ出て、記事一覧とトップには出ない。作品を扱わない note の記事は足さない
- **トップの文章を直す**：`profile.md` の frontmatter の `links` だけがトップ（ページの終わりのリンク）に出る。画面に出るのはアイコンと名前だけで、`note` は Markdown 版と llms.txt に出る。本文は Markdown 版と `/llms-full.txt` に出る。
  サイトの名前と持ち主は `src/site.ts` の `SITE`、トップの各段の 1 行は同じファイルの `SECTIONS` の `lead`（24 字以内。一覧ページの題名の下にも出る）。左の目次に添える日本語は `hint`（8 字以内）

### 文面の書き方

2026-12-21 に外部の AI（文面の担当）のレビューで直した所から、次も同じ指摘を受けないようにまとめた。書いたら下の点で読み直す。

- **`summary` は、初めて見る人に向けて「何を作っているか」から始める。** 詳細ページで最初に読まれる。 目的（学習用・自分用など）は後ろに置く。例：「設計力を身につけるための学習用リポジトリ」→「申請・承認の業務 API を自力で実装し、…を学ぶ学習用リポジトリ」
- **内輪の言葉は、ふつうの語にするか、初めて出る所で役割を添える。** 例：「昇格」→「理解度を上げる」、「マーケットプレイス」→「プラグイン集（マーケットプレイス）」、「public-profile」→「公開用データ（public-profile）」、「HANDOFF」→「引き継ぎ文書 HANDOFF」、「トリアージ」→「仕分け（トリアージ）」
- **`summary` に名前を 4 つ以上並べない。** 「PLAN・SPEC・TODO・…」は「役割を分けた開発文書」のようにまとめ、名前は本文で出す
- **同じ物はサイト全体で同じ語で呼ぶ。** 状態は札と同じ「一時停止」（「休止中」と混ぜない）、「ひな形」（「雛形」と書かない）、Tools の中身は「道具」（「部品」と言わない）、段の数は「6 段階」
- **文体はページの中でそろえる。** 詳細ページの本文は です・ます。入口の説明（`lead`）・`short`・`summary`・`highlights` は今の形（体言止めか常体）のまま
- **入口の説明（`SECTIONS` の `lead`）は、その一覧に載っている物すべてに当てはまるように書く。** 種類の違う物を足したら（例：Projects に事例集）、説明も直す
- **サイト全体を見直したら、`profile.md` の `updated`（最終確認日）を今日にする**
- **言い換えで事実を変えない。** 外部の AI の案でも、事実が増える・意味が変わる言い換えは入れない。本文同士の食い違いに気づいたら、どちらかに寄せる前に事実を確かめる

反映は `npm run build` が通れば完了。`main` へマージすると Cloudflare Workers が自動でデプロイする。

## 公開してよい情報の線引き

このリポジトリは公開を前提にしている。`public-profile/` は、非公開の正本群から「一般公開して問題ない、作ったもの・仕組み・記事の情報」だけを **手で抜き出したもの** で、自動同期はしない。

**このサイトはキャリアの情報を載せない。** これまでの仕事の内容・技術の到達度の評価・取得した認定は、別の非公開の置き場で扱う。このサイトからそこへのリンク・案内は置かない。

**ほかに書かないもの**：家族、金銭、住所、生年月日・年齢、勤め先の名前と内部情報、人事評価・給与、健康、連絡先、認証情報、ローカルのパス。

- `npm run lint` がパターンを機械的に検査する（`scripts/public-profile-rules.json`）。ヒットしたら **書き直す**。許可リストは作らない
- `npm run check:dist` がビルド後の `dist/` 全体を同じパターンで検査する。HTML に出ない Markdown 版・`llms.txt`・サイトマップへの漏れもここで止まる
- パターンにできないもの（会社名・製品名・固有の案件名）は、PR を出す前に目視で確認する
- 非公開のリポジトリは「存在と目的」だけを書き、中身は書かない

## ライセンス

コード（`src/` `scripts/` `tests/` 設定ファイル）は MIT（[LICENSE](LICENSE)）。
`public-profile/` の文章と `public/og.png` は著作権を留保する（引用・要約は自由。丸ごとの転載は不可）。

## 開発ドキュメント（AI 向け）

`PLAN.md`（何を・なぜ）/ `SPEC.md`（確定仕様）/ `DESIGN.md`（見た目の決まり）/ `TODO.md`（タスク）/ `KNOWLEDGE.md`（技術判断とハマりどころ）/
`HANDOFF.md`（現在地）/ `logs/decisions.md`（合意した判断の台帳）/ `docs/design-candidates/`（見た目や名前を複数の AI の案から選んだときの記録）。
