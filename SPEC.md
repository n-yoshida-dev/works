# SPEC

**実装が参照する正本。** ユーザーの確認を経たものだけを書く。何を作るか・なぜ作るかは `PLAN.md`、決めた理由は `logs/decisions.md`。
見た目の値と部品の形は `DESIGN.md`（値の正本は `src/styles/global.css`）、人間向けの構成・運用・公開してよい情報の線引きは `README.md`。同じ事実を二重に書かない。
コードのコメントの「SPEC.md §3」「§4」は、この文書の節を指す。

## 1. コンテンツモデル（`public-profile/`）

型の正本は `src/content.config.ts`。ここには意味だけを書く。

| コレクション | 場所 | 主な項目 | 用途 |
|---|---|---|---|
| `projects` | `projects/*.md` | title / kind（app・tool・system）/ short / summary / repo / site / visibility（public・private・archived）/ audience（anyone・read・self・study）/ status（active・paused・done・archived）/ period / stack / featured / vibeCoding / screen / evidence / roles / order / systems / highlights | `kind: app`（省略時）は Projects、`kind: tool` は Tools、`kind: system` は Systems に出す。1 ファイル 1 リポジトリ |
| `systems` | `systems/*.md` | title / short / summary / order / components / highlights | Systems。開発・学習・読書の仕組みの読み物。`kind: system` の作品と `order` の順に混ぜて並べる |
| `pages` | `profile.md` だけ | title / description / updated / intro / picks / links | トップの自己紹介・代表作・外部リンクと、Markdown 版の本文 |
| `articles` | `articles.json` | id / title / url / platform / publishedAt / tags / series / summary / projects | Writing。`projects` は記事が扱う作品の slug で、その作品の詳細ページにも出す（2026-12-25）。`platform: note` の記事は作品の詳細ページにだけ出し、記事一覧とトップ（それぞれの本数も）には入れない（2026-12-25）。連載（series）ごとにまとめ、連載の中は古い順。連載どうしは最初の記事が古い順（2026-12-22） |

- `short` はトップ・一覧ページ・詳細ページの題名の下に出す短い一言。句点なし・24 字以内（スキーマで確認。2026-12-23）
- `summary`（1〜2 文）は要約。詳細ページの題名と `short` のすぐ下・Markdown 版・`llms.txt` に出し、トップと一覧には出さない。開いた人が最初に読むので、初めて見る人に分かる言葉で書く（2026-12-23）。
  一覧のために summary を削ると AI 向けの情報が減るので、項目を分けている
- `highlights` は詳細ページの要点。どの作品・仕組みにも書く（無いとビルドが落ちる）。3 行まで。本文に書いた事実だけから作る
  判断したこと・失敗して直したことを、機能の説明より優先する（2026-12-23）
- `screen` は実際の画面の写真か、架空のデータで作った見本（見本は `note` に見本だと書く。2026-12-26）。写真は架空のデータの画面か、人のデータが出ない画面のある作品だけに使う。詳細ページで線の絵の代わりに出す（2026-12-23。人のデータが出ない画面は 2026-12-25）
- `audience` は見た人が使える物か（誰でも使える・誰でも読める・自分用・学習用）。リポジトリの公開状態（`visibility`）とは別に、どの作品にも書く（2026-12-26）
- `kind: system` は、アプリの形をしていない、作業を回す仕組みと、その事例集（2026-12-29）
- `audience: study` の作品は、Projects の一覧で「学習用」の区分に分ける（`featured` より優先。2026-12-29）
- `featured: false` の作品は一覧の「そのほか・実験」にまとめ、1 行 1 件の小さい形で出す（§4）
- `vibeCoding: true` はコードを AI が書いた作品。詳細ページ・Markdown 版・`llms.txt` に、自分と AI の分担を同じ 1 行で出す（トップと一覧ページには出さない。2026-12-23）
- `evidence` は要点を確かめられる記録（判断・コード・テスト）へのリンク。3 つまでで、無くてよい（2026-12-26）
- `roles` は作品ごとの分担（自分で決めたこと・AI に任せたこと・自分で確かめたこと）。判断の記録で確かめられる作品だけが持ち、詳細ページと Markdown 版では上の 1 行の代わりに出す（2026-12-23）
- `visibility: private` の作品は存在と目的だけを書き、`repo` を書いてもリポジトリへのリンクを出さない（開くと 404 になるため。`src/lib/project-summary.ts` の `publicRepoUrl`）
- `site` は作品の公開サイト。詳細ページ・Markdown 版・`llms.txt` にリンクを出す。本文が空の作品は詳細ページを作らない（一覧だけに出る）
- `projects.systems` は `systems` の slug を指し、壊れていないことをテストで確かめる。`systems.components` は Projects の slug か外部の名前（外部の名前も入るので検査しない）
- `updated`（`profile.md`）は最終確認日。YAML の日付は Date として読まれるので、型で `YYYY-MM-DD` の文字列にそろえる
- `profile.md` の `intro`（自己紹介）と `picks`（代表作の slug）は、表紙のすぐ下に出す。表紙そのものには一言と要点を置かない（`logs/decisions.md` 2026-10-22・23）

## 2. ページとルート

| ルート | 内容 | Markdown 版 |
|---|---|---|
| `/` | トップ。表紙・件数と中身を並べた 4 段（§4） | `/profile.md` |
| `/projects`・`/projects/<slug>` | Projects の一覧（`kind: app`）と詳細 | `/projects/<slug>.md` |
| `/tools`・`/tools/<slug>` | Tools の一覧（`kind: tool`）と詳細 | `/tools/<slug>.md` |
| `/systems`・`/systems/<slug>` | Systems の一覧と詳細（読み物の仕組みと、`kind: system` の作品） | `/systems/<slug>.md` |
| `/writing` | 技術記事の一覧（連載ごと） | `/writing.md` |
| `/ask` | Ask AI（プロンプトの全文・コピー・各 AI へのリンク。§3） | — |
| `/llms.txt` | AI 向けの索引（llmstxt.org の形：H1・引用の要約・H2 ごとのリンク一覧。節は Projects・Tools・Systems・Writing ほか） | — |
| `/llms-full.txt` | 主要ページの Markdown 版を 1 ファイルにつないだもの（Projects の後ろに Tools） | — |
| `/sitemap-index.xml`・`/robots.txt`・`/og.png`・`/favicon.svg` | 補助 | — |

- ページはこれだけ。仕事の内容や技術の到達度を扱うページは持たない（`PLAN.md`「やらないこと」）
- URL は拡張子・末尾のスラッシュなし（`trailingSlash: 'never'`、`build.format: 'file'`、Workers の `html_handling`）
- Markdown 版のある HTML ページ（トップ・各詳細・`/writing`）は、`<link rel="alternate" type="text/markdown">` とフッターのリンクで Markdown 版を指す
- **検索結果に出る題名（`<title>` と OGP の題名）**は「名前：一言 — works」（例：OrgFlow：申請・承認の業務 API — works）。一言は詳細ページなら `short`、一覧ページなら `SECTIONS` の `lead` を使い、別に書かない。
  トップは `src/site.ts` の `homeTitle`、`/ask` は題名だけ。画面の見出しには出さない（2026-12-25）
- 検索エンジン向けの構造化データ（JSON-LD）は、トップにサイトの名前（WebSite）、詳細ページにパンくず（BreadcrumbList）だけを置く。`robots.txt` はビルドのときに作り、サイトマップの絶対 URL を書く（`src/lib/seo.ts`。2026-12-25）
- 絶対 URL は `Astro.site`（`astro.config.mjs` に書いた本番の URL。環境変数 `SITE_URL` があればそちら）から組み立てる
- 本番の URL は `https://n-yoshida.dev`。前の `n-yoshida-works.vercel.app` に来た人は、同じパスの新しい URL へ恒久の転送（308）で送る（`vercel.json`。2026-12-26）。置き場所は Cloudflare Workers で、Vercel はこの転送のためだけに残す（2026-12-28）
- サイトの名前は「works」、持ち主は「Yoshida」（`src/site.ts` の `SITE`）。タブの題名の末尾（トップでは先頭）と OGP の site_name は名前、フッターの著作権表示と Ask AI の依頼文は持ち主

## 3. Ask AI

- 自前のチャットは持たない。訪問者の AI に渡すプロンプトを見せ、「ChatGPT で開く」「Claude で開く」「Gemini（コピーして貼り付け）」とコピーを置く
- プロンプトは `src/lib/ask.ts` の 1 か所。本文は英語（答えの言葉を指定しないと英語で返るので、日本語で答えるよう指示する）。中身：
  - `/llms.txt` を最初に読ませ、作ったもの（アプリ・開発の道具・仕組み・技術記事）を紹介させる。読む先はこのサイト・GitHub のリポジトリ・記事など `llms.txt` からリンクしたもの
  - 最初の答えは短くさせる：5 行以内の概要（1 行 1 文・40〜60 字で、作品名・何をするか・技術などの具体的な事実を入れる）、もっと聞くよう促す自然な一文、短い質問の例 3 つ（30 字前後まで）。詳しいことは聞かれてから
  - 名前は「Yoshida」と書かせ、漢字を推測させない。出典に無いことを推測させない。前の会話の記憶を使わせず、作品は出典にある名前で挙げさせる（2026-11-13）。頼った出典をリンクで示させる
  - 職種の言葉と「このサイトに無いもの」の文は書かない（`logs/decisions.md` 2026-10-20・22）
- **入口のメニュー**（`src/components/AskEntry.astro`）：右下の追従ボタンとトップの Ask AI 節のボタンは、押すと「ChatGPT で開く」「Claude で開く」「Gemini（コピーして貼り付け）」「プロンプトを見る」（`/ask`）のメニューを開く。
  開け閉めは HTML の popover で、外を押すか Esc で閉じる。マウスを乗せただけでは開かない（乗せたままだと Esc で閉じられないため。2026-12-22）。各 AI は新しいタブで開く
- **Gemini にはサイトの全文を渡す**：Gemini は URL でプロンプトを受け取れず、`llms.txt` の URL を渡しても中身を取得できなかった。
  そこで Gemini のボタンは、「`---` の後ろがサイトの全文。URL は開かなくてよい」と書いたプロンプト（`buildPastedPrompt`。答え方の指示は URL 版と同じ）の後ろに `/llms-full.txt` の全文をつないで、クリップボードへ写す（`src/scripts/ask-copy.ts`）。
  全文は入口にマウスを乗せた・メニューを開いた・`/ask` を開いた時点で先に読み込む。写せなければ、元のページの上の中央に「コピーできませんでした」の知らせと全文（`/llms-full.txt`）へのリンクを出す（`src/components/AskCopyNotice.astro`。閉じるまで残す）
- `/ask` の見出しとタブの題名は同じ言葉「Ask AI about this site」（`src/site.ts` の `ASK_BUTTON_LABEL`）。右下のボタンは丸の中に収まるよう「Ask AI」だけを見せ、読み上げには同じ全文を渡す（2026-12-23）。「portfolio」は画面にも依頼文にも使わない

## 4. トップと一覧・詳細の見せ方

見た目の値（色・文字・余白・角）と部品の形は `DESIGN.md`。ここには何をどこに置くかを書く。

- **トップは「表紙 → 自己紹介と代表作 → Projects・Tools・Systems・Writing の 4 段」**だけにする。1 段に並べる数に上限を付け、全部の一覧は各ページ（`/projects`・`/tools`・`/systems`・`/writing`）に置く（2026-12-23）。
- **トップ以外のページは左の固定目次 + 本文**。目次は 6 項目（About / Projects / Tools / Systems / Writing / Ask AI。`src/site.ts` の `SECTIONS`）で、英語の名前の右に短い日本語（`hint`）を添え（狭い画面では出さない。2026-12-26）、今いるページの項目を強調し、下に GitHub・Qiita をアイコン付きで置く。
  狭い画面では全項目を上部に横並びで出し、ボタンで隠さない。リンクは詳しい版のページに飛び、パンくずの行き先とそろう。詳しい版の無い About だけは、トップの自己紹介（`/#intro`。2026-12-23）
- **トップの先頭は画面 1 つ分の表紙**：サイトの名前（大きく）・持ち主の行（「Yoshida / n-yoshida-dev」。`class="lead"`）・目次 5 項目（About を除く。表紙そのものが About の節のため。2026-11-13）だけを置き、下端に ↓。表紙の中の名前と持ち主の行が About の節
  - 目次の 1 行は番号（01〜05）・節の名前・件数。件数は Projects（全体の件数）・Tools・Systems・Writing の 4 節で、データから数える。PC では件数の横に 1 件 1 マスの小さな図を並べる
  - 開いたときに 1 回だけ、線が引かれ、文字と目次の行が下から浮かび、マスが左から現れる（CSS だけ）。`prefers-reduced-motion: reduce` では動かさない
  - 目次の行き先は各ページ（`/projects` など。トップの中の節ではない）
- **表紙の下端の ↓** は、すぐ下の自己紹介へのリンク。キーボードと読み上げでも使える。表紙には文字リンクを置かない
- **表紙のすぐ下に、自己紹介（3 行・100 字以内）と代表作 3 件**を置く（`profile.md` の `intro` と `picks`）。自己紹介は何を作る人かだけを書く。代表作は絵・題名・`short`。PC は左右に、64rem 未満は縦に並べる（2026-12-23）
- **その下は、1 節を 1 段にし、左に件数、右にその中身を小さく並べる**。作った物の数と種類が一目で分かるようにするため（1 件を大きく見せると、それだけしか作っていないように見える）。
  - 左は大きな件数・名前・→・「これは何か」の 1 行（`SECTIONS` の `lead`。24 字以内）。左の全体が一覧ページへのリンク
  - 右は Projects・Tools・Systems なら絵・題名・`short` を 1 段 10 件まで（Projects は主なアプリ・学習用・そのほかの順）。1 件の全体が詳細ページへのリンク。Writing は最新の記事の題名を 4 本まで
  - 並べきれない段には、下に「すべて見る（12 件）」のリンクを置く（2026-12-26）
  - 5 列。64rem 未満は 3 列。40rem 以下は件数の下に中身を 2 列で置き、`short` も出す（2026-12-23）。左の目次は出さない（表紙の目次と各段の左が同じ役目をするため）
- **4 段の下**に外部リンク（`profile.md` の `links`）と最終確認日。
  外部リンクはアイコンと名前だけで、説明の `note` は Markdown 版と `llms.txt` だけに出す
- **画面の幅で段階的に構成を変える**：100rem（1600px）以上はトップだけ本文を広げる。64rem 未満は上部の目次、40rem 以下はトップの段の左右を縦に積む（一覧ページの絵のタイルは 2 列のまま）。
  トップ以外のページは本文の幅を広げない（長い文が読みにくくなるため）
- **一覧ページ（`/projects`・`/tools`・`/systems`）の 1 件は、線の絵・題名・短い一言（`short`）だけ**。枠で囲まず 2 列に並べ、件数が奇数なら先頭を 2 列分の幅にする。
  `/projects` は「主なアプリ」「学習用」「そのほか・実験」の順に分ける（2026-12-29）。「学習用」と「そのほか・実験」は、線で区切った 1 行 1 件（小さい絵・題名と一言・状態・→）にして、主なアプリを目立たせる。行の全体がリンク（2026-12-23）。
  題名の下に「これは何か」の 1 行（`SECTIONS` の `lead`）を出す（2026-12-26）。ほかの説明文・技術・期間・備考・リンクは置かず、詳細ページに任せる。
  `/projects` と `/tools` では、絵の右上に、使える物かの札（`audience`）を出し（「学習用」の区分では、見出しと同じ言葉になるので出さない。`/systems` は札を持たない読み物が混ざるので出さず、詳細ページで見せる。2026-12-29）、状態はふつう（進行中）と違うときだけ添える。リポジトリの公開状態は一覧に出さない（2026-12-26）。絵の形は `src/lib/figures.ts`（全件にあることをテストで確かめる）。一覧には画面の写真を使わない（理解度や金額が写り、更新のたびに古くなるため。2026-12-23）
- **`/writing`** は見出しに本数を添え、題名の下に 1 行の説明を出し（2026-12-26）、連載ごとに「公開した月・題名」を並べる。**`/ask`** は一文とボタンを先に出し、プロンプトの全文・AI が読むもの・答えの確かめ方は畳む（2026-12-23）
- **詳細ページ**は、どのページも同じ順に見せる：題名・`short` → 要約（`summary`）→ 開くボタン（公開サイト・GitHub）→ 使える人・期間・状態の 1 行 → 線の絵か、画面の写真・見本 → 分担（`roles` のある作品だけ）→ 要点（`highlights`）→ 要点を確かめられる記録（`evidence` のある作品だけ。2026-12-26）→「詳しく読む」→ この作品の記事 → 関連（2026-12-23）
  - 開いた直後に見える文字は 400 字以内。技術と本文は「詳しく読む」（`<details>`）に畳み、開く前に中身が分かるよう本文の見出しを 5 つまでリンクで添える。見出しを押すと本文が開いてその場所へ、「詳しく読む」を押すと開いた中身の頭へ動く（`src/scripts/open-detail.ts`。2026-12-26）
  - その作品を扱う記事があれば、「この作品の記事 n 本」に畳んで、公開した月と題名を古い順に並べる（2026-12-25）
  - 関連する仕組み・作品は、一覧の行と同じ形（絵・題名・一言・→）で 3 件まで見せ、残りは「ほか n 件」に畳む
  - 公開サイトのボタンだけを塗る。非公開の作品はリンクの代わりに「リポジトリは非公開」と出す
- **HTML は人間向けに短く、Markdown 版・`llms.txt` は AI 向けに詳しく**。Markdown 版には本文の全文を出す。同じ文章を両方に同じ量で出さない
- **右下の Ask AI ボタン**は `/ask` 以外の全ページに置く（トップでは表紙の上に出さず、本文と一緒に下から入ってくる）。作品より目立たせず、小さく、塗らずに線で描く（2026-12-23）。
  狭い画面（64rem 未満）では本文に重なるので追従させず、本文の終わり（フッターの前）に置く。トップも同じ（2026-12-23）
- ボタンは文字色で描き、青はリンクにだけ使う。グラデーションは使わず、影は右下の Ask AI ボタンだけに使う（`DESIGN.md`「Do's and Don'ts」）

## 5. 検査

CI（`.github/workflows/ci.yml`）：`format:check` → `lint`（`public-profile/` の禁止語スキャン）→ `typecheck` → `test` → `build` → `check:home`（ビルドしたトップに「何の人か・何を作ったか・どう開発しているか」の節が中身つきで出ているか）→ `check:look`（ビルドしたページが §4 の見せ方を守っているか。2026-12-23）→ `check:dist`（ビルド後の `dist/` 全体の禁止語スキャン）→ AI 向けファイルの存在確認。別のジョブで秘密情報の混入を検査する。

- `check:look` が落ちたら、上限や規則をゆるめずに中身を直す。見せ方を変えると決めたときだけ、この文書と `scripts/check-look.mjs` を同じ PR で直す
- 禁止語のパターンは `scripts/public-profile-rules.json`。ヒットは書き直しで解消し、許可リストを作らない
- 手で回す検算（CI には入れない）：`check:articles`（Qiita と `articles.json`）・`check:repos`（`visibility` と GitHub）。使い方は `README.md`
