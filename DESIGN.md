---
name: works
description: Yoshida の制作活動ハブ。自作アプリ・開発支援ツール・開発と学習の仕組み・技術記事を紹介する静的サイト。見た目は「GitHub や技術文書と並べて違和感のない、線で区切った静かな紙面」
version: alpha
colors:
  fg: "#1f2328"
  fg-muted: "#59636e"
  line: "#d1d9e0"
  link: "#0969da"
  bg: "#ffffff"
  bg-subtle: "#f6f8fa"
  code-bg: "#f0f2f4"
typography:
  cover-name:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans JP', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif"
    fontSize: 7rem
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.035em
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans JP', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif"
    fontSize: 1.75rem
    fontWeight: 600
    lineHeight: 1.35
  heading:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans JP', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif"
    fontSize: 1.35rem
    fontWeight: 600
    lineHeight: 1.35
  card-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans JP', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif"
    fontSize: 1.05rem
    fontWeight: 600
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans JP', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif"
    fontSize: 1rem
    lineHeight: 1.75
  note:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans JP', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif"
    fontSize: 0.8rem
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace"
    fontSize: 0.8rem
rounded:
  sm: 4px
  md: 6px
  lg: 8px
  pill: 999px
spacing:
  xs: 0.3rem
  sm: 0.9rem
  md: 1.5rem
  lg: 3rem
  gutter: 16px
components:
  page:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.fg}"
    typography: "{typography.body}"
  muted-text:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.fg-muted}"
  card:
    backgroundColor: "{colors.bg-subtle}"
    textColor: "{colors.fg}"
    rounded: "{rounded.lg}"
  card-link:
    backgroundColor: "{colors.bg-subtle}"
    textColor: "{colors.link}"
  card-note:
    backgroundColor: "{colors.bg-subtle}"
    textColor: "{colors.fg-muted}"
    typography: "{typography.note}"
  button-primary:
    backgroundColor: "{colors.fg}"
    textColor: "{colors.bg}"
    rounded: "{rounded.sm}"
  divider:
    backgroundColor: "{colors.line}"
---

## Overview

**状態：今ある決まりを写したもの**（2026-10-20 に作成）。新しい決定はしていない。
前身のサイト（非公開の保存用）で決めた見た目をそのまま引き継いでいる。決めた日付は CSS のコメントにあり、
判断の要約は `logs/decisions.md`（末尾の「前身から引き継いだ判断」と、2026-10-20 以降のエントリ）にある。
値の正本は `src/styles/global.css`。ここと食い違ったら CSS に合わせてここを直す。画面のファイルを変える前に、この 1 枚を読む。

- **誰が、どんな場面で使うか**（Claude の言葉）：作ったものに興味を持った人が、GitHub や Qiita のリンクから来て、PC かスマホで開く。
  訪問者が自分の AI に読ませることもある（Ask AI・`llms.txt`）
- **画面の仕事**（Claude の言葉）：何を作っているか（Projects・Tools・Systems・Writing）を 1 枚のトップで見せ、詳しい版とリポジトリ・記事へ送る
- **雰囲気の言葉 3 つ**（Claude の言葉。CSS 冒頭の方針から）：読みやすい・静か・技術文書のよう
- **避けたい見た目**（前身でユーザーが言ったことの要旨。原文は ops に記録）：どこにでもある部品集の見た目、文章ばかりで素っ気ない百科事典のような紙面、
  ひと目で AI が作ったと分かる見た目、ぎらついた見た目（グラデーション・光るカード・3D・ロゴの羅列のような SaaS 風）
- **手本の画面**：GitHub と技術文書（CSS 冒頭の方針「GitHub や技術文書と並べて違和感がない見た目」）
- **このサイトだけの見どころ 1 つ**：トップの表紙（開いた直後の 1 画面に、サイトの名前・持ち主の行・目次だけを置き、目次の行が浮かんで線が引かれて開く）
- **題名**：サイトの名前は「works」。表紙では名前の下に小さく「Yoshida / n-yoshida-dev」を添える。名前の下に一言は置かない（`logs/decisions.md` 2026-10-23。コンペの記録は `docs/design-candidates/2026-10-23-site-name/`）

## Colors

色は「文字・薄い文字・線・リンク・背景」の 5 つと、その補助（絵の面の地・コードの地）だけ（CSS 冒頭の方針）。

| 名前（CSS の変数と同じ） | 明るい画面 | 暗い画面 | 役割 |
|---|---|---|---|
| fg | #1f2328 | #e6edf3 | 本文の文字・塗りのボタンの地 |
| fg-muted | #59636e | #9198a1 | 薄い文字（補足・件数・バッジ・技術タグ）・一覧の絵の線 |
| line | #d1d9e0 | #3d444d | 区切りの線・バッジの枠 |
| link | #0969da | #4493f8 | リンクだけ（青はリンク専用。ボタンと「詳しく読む」は文字色で描く）。文の中のリンクは色に加えて常に下線を引く（周りの文字と明るさの差が小さいため。2026-12-21） |
| bg | #ffffff | #0d1117 | 画面の地・塗りのボタンの文字 |
| bg-subtle | #f6f8fa | #161b22 | 絵の面の地・表の見出しの地・コードの枠 |
| code-bg | #f0f2f4 | #1c2129 | 文中のコードの地 |

- 明暗は OS の設定に従う（`prefers-color-scheme`）。切り替えのボタンは持たない
- 文字と背景の濃さの差（WCAG 2 のコントラスト比。2026-10-20 に測定）：薄い文字は明るい画面で地 6.11・カードの上 5.74、暗い画面で地 6.50・カードの上 5.94。
  リンクはカードの上で明るい画面 4.88・暗い画面 5.58。どれも 4.5 以上
- グラフの色：グラフは使わない。トップの Writing の「連載 × 公開月」の図は ■ を薄い文字色で並べるだけ
- 上の YAML は明るい画面の値だけ（書式に暗い画面の欄が無いため）。暗い画面の値はこの表と CSS が持つ

## Typography

- **Web フォントは読み込まない**（外部への通信 0）。OS の書体の並び：`-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans JP', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif`
- 等幅の書体（`ui-monospace` から始まる並び）は、コード・期間・技術タグ・表紙の目次の番号と件数に使う
- 文字の大きさの段：表紙の名前 4.5〜7rem（画面の幅で変わる）／ページの題名 1.75rem／節の見出し 1.35rem／絵のタイルの題名 1.15rem／1 行 1 件の題名 1.05rem／本文 1rem（16px。40rem 未満は 15.5px）／
  一文・表紙の持ち主の行 0.95rem／補足 0.8〜0.875rem／バッジ 0.75rem／表紙の目次の番号 0.7rem
- 太さは 600（見出し）と 400（本文）。表紙の目次の名前は 64rem 未満で 600、64rem 以上で 500
- ページの説明文（`.lead`）・一覧の一言・トップの一言と入口の説明・詳細ページの要点は文節で折り返す（`word-break: auto-phrase`。Chromium だけで効く）。
  要点は 2026-10-20 の点検で「テンプレー／ト」の折れが出たので足した（Claude が選んだ直し方。ユーザーは未確認）
- 行間：本文 1.75、見出し 1.35、表紙の名前 1
- 日本語を斜体にしない

## Layout

- **トップ**：開いた直後の 1 画面が表紙（サイトの名前・持ち主の行・目次）。PC は左に名前と持ち主の行、右に目次の 2 列で、上下の中央をそろえる。スマホは縦に並べ、目次は 2 列。
  そのすぐ下に自己紹介と代表作 3 件。その下は Projects・Tools・Systems・Writing を 1 段ずつ、左に大きな件数、右に中身を小さく並べ、段の間は細い線で区切る。左右の端は表紙とそろえ、左の目次は出さない（2026-12-23）
- **左の固定目次**：64rem 以上で左に 16rem の目次を固定する（`position: sticky`）。64rem 未満は上部に横並びで畳む。トップでは、表紙の中に同じ目次があるので出さない
- **本文の幅**：最大 52rem で、目次の右の残りの中央に置く。トップは表紙と同じ最大 68rem（100rem 以上は 92rem）
- **一覧の列**：一覧ページはどの幅でも 2 列（件数が奇数なら先頭を 2 列分の幅に）。`/projects` の「学習用」と「そのほか・実験」は 1 行 1 件。トップの段の中身は 5 列（64rem 未満は 3 列、40rem 以下は 2 列）
- **余白**：左右の端は 16px（64rem 以上は 3rem）。一覧ページの行の間 2.2rem・列の間 1.5rem（40rem 未満は 1.6rem・0.9rem）、1 行 1 件の行の上下 0.8rem、外部リンクの間 2.2rem。
  見出しの上は 2em。トップの 1 件の高さは 27rem 以上（40rem 以下は中身の高さ + 上下 2rem）
- **右下の Ask AI ボタン**：64rem 以上では、どのページでも右下に、画面の端から 1.5rem 離して留める（`/ask` では出さない）。トップでは表紙の上には出さず、本文と一緒に下から入ってくる。
  64rem 未満では留めず、本文の終わりに右寄せで置く（本文の文字に重ねない。トップも同じ。2026-12-23）
- **押す所の大きさ**：スマホ（`pointer: coarse`）では、目次・パンくず・詳細ページのボタンの押せる範囲を、見えない面で上下 44px に広げる。文字と並びは変えない。文の途中のリンクは広げない（2026-11-11）。
  表紙の目次の行と下端の ↓ は、行・箱そのものを 44px にする（線で区切られていて隣と重ならないため。2026-12-21）
- **マウスを乗せたときの見た目**（下線・枠の色・目次の →）は `@media (hover: hover)` の中だけに書く。スマホで押したあとに残らないようにする

## Elevation & Depth

- 影は右下の丸い Ask AI ボタンだけに使う（本文の上に浮いて見せるため。2026-12-23）。ほかには使わない。ほかに重なるのはそのメニューとコピー失敗の知らせだけで、境目は線で見せる

## Shapes

- 角：コードと技術タグとボタン 4px、コードの枠・メニュー・コピー失敗の知らせ 6px、絵の面 8px、バッジは丸（999px）、右下の Ask AI ボタンは円
- 線：1px の `line`。節の見出しの下・表紙の行の区切り・1 行 1 件の行の区切り（`/projects` の「学習用」「そのほか・実験」）・トップの 1 件ごとと入口の区切り

## Components

| 部品 | CSS のクラス | 形 |
|---|---|---|
| 表紙 | `.cover` `.cover-id` `.ix` | 地色もカードも使わず線だけで区切る。名前は大きく、持ち主の行は小さく薄い文字。目次は行ごとに線で区切る |
| トップの自己紹介と代表作 | `.intro` `.picks` `.pick` | 左に 3 行の文（22rem）、右に代表作 3 件。作品は段の中身と同じ形で、絵を大きくする。64rem 未満は縦に積み、作品は絵の右に題名と一言を置く（2026-12-23） |
| トップの段の左 | `.shelf` `.shelf-head` | 件数を大きく（3〜5rem）、名前と →、「これは何か」の 1 行（24 字以内）。左の全体がリンク。幅は 14rem（40〜64rem は 11rem） |
| トップの段の中身 | `.shelf-items` `.shelf-item` | 薄い地色の面に小さな線の絵（線は文字色）、その下に題名と一言。1 件の全体がリンク |
| 段の「すべて見る」 | `.shelf-all` | 並べきれない段だけ、中身の下に右寄せのリンクで、全部の件数を添えて置く（2026-12-26） |
| 左の目次に添える日本語 | `.nav-hint` | 名前の右に薄い小さな文字。64rem 未満では出さない（2026-12-26） |
| トップの記事 | `.shelf-articles` | 最新の記事の題名だけを、細い線で区切って並べる |
| 外部リンクの一覧 | `.link-cards` `.link-card` | トップの終わりに、線のアイコンと名前（リンク色）だけを横に並べる。1 つの高さは 44px |
| 「学習用」「そのほか・実験」の行 | `.index-rows`（`IndexItem.astro`） | 下の線で区切り（いちばん上は見出しの下線が兼ねる）、小さい絵・題名と一言・状態・→ を 1 行に並べる。行の全体がリンク。→ は薄い文字色で、いつも見せる（2026-12-23） |
| 一覧ページの 1 件 | `.index-grid` `.index-item`（`IndexItem.astro`） | 枠で囲まない。薄い地色の面に線の絵、その下に題名と短い一言。絵の右上に薄い文字で、使える物かの札（誰でも使える・自分用など）と、ふつうと違うときだけ状態を出す（2026-12-26）。`/projects` の「学習用」の区分では、見出しと同じ言葉の札を出さない（2026-12-29）。`/systems` は札を持たない読み物が混ざるので、札も状態も出さない（2026-12-29） |
| 線の絵 | `.fig`（`Figure.astro`・`src/lib/figures.ts`） | 96×64 の枠に、薄い文字色の線（1.5）と塗りの四角だけで描く。表紙の目次の ■ と同じ調子。色・影・ロゴは使わない。詳細ページにも同じ絵を置く |
| 詳細ページの上の部分 | `.detail-summary` `.detail-actions` `.detail-facts` `.detail-fig` | 題名と薄い一言の下に、要約を本文の色で置く。その下に、公開サイト（塗り）と GitHub（線）のボタン、薄い小さな文字で使える人・期間・状態の 1 行、線の絵（2026-12-23） |
| 詳細ページの画面の写真・見本 | `.detail-screen` | 線の絵の代わりに置く写真か見本。見本は白と灰の濃淡だけで作り、下の 1 行に見本だと書く（2026-12-26）。幅いっぱい、1px の線と 8px の角。下に薄い小さな 1 行で、架空のデータだと添える（人のデータが出ない画面なら、何の画面かを書く）（2026-12-23） |
| 要点を確かめられる記録 | `.detail-roles`（`evidence`） | 要点のすぐ下に、分担と同じ形で判断・コード・テストへのリンクを並べる（2026-12-26） |
| 詳細ページの分担 | `.detail-roles` | 絵の下に 3 行。左に薄い小さな見出し（10rem）、右に中身。行は細い線で区切る。40rem 以下は縦に積む（2026-12-23） |
| 技術タグ | `.tag-list` | 等幅の小さい文字と 4px の枠 |
| 詳細ページの本文 | `.highlights` `.more` `.more-contents`（`FoldedBody.astro`） | 要点 3 行を先に出し、技術・本文は「詳しく読む」（`<details>`。文字色の太字）で畳む。すぐ上に本文の見出しを小さなリンクで並べ、押すと開いてその場所へ動く（2026-12-26）。「この作品の記事 n 本」（`ProjectArticles.astro`）も同じ畳み方（2026-12-25） |
| 詳細ページの関連 | `.index-rows`（`RelatedRows.astro`） | 「そのほか・実験」と同じ行。3 件まで見せ、残りは「ほか n 件」に畳む |
| ボタン | `.button` `.button-primary` | 線だけ。塗るのは主なボタンだけ（文字色の地 + 背景色の文字） |
| 右下の Ask AI ボタン | `.ask-fab`（`AskEntry.astro`） | 直径 3.25rem の円に「Ask AI」を 2 行。地色と線、薄い影で、作品より目立たないように浮かせる（2026-12-23）。全文の「Ask AI about this site」は `aria-label` で読み上げに渡す |
| コピー失敗の知らせ | `.ask-notice`（`AskCopyNotice.astro`） | 画面の上の中央に出す。メニューと同じ地色・線・6px の角で、影は使わない。太字の 1 行・次にすること・全文へのリンクと「閉じる」 |

- キーボードのフォーカスはブラウザの既定の枠のまま（消していない）。表紙の目次はフォーカスでも名前に下線が付く

## Do's and Don'ts

守ること：

- 文字と背景の濃さの差は明暗どちらも 4.5 以上
- 動きはトップの表紙を開いたときの 1 回（約 1.7 秒）と、表紙の目次にマウスを乗せたときの → だけ。`prefers-reduced-motion` のときは動かさない
- 色を足すときは、暗い画面の値も同時に決める
- JavaScript は Ask AI のコピーと、「詳しく読む」を開いたときの移動だけ（`CLAUDE.md`）。ライブラリを足さない
- 画面のファイルを変えた PR は、/apps-workflow:look の「B 毎回の点検」を通す
- 文の中のリンクは色だけでなく下線でも見分けられるようにする（リンクの青と周りの文字は明るさの差が小さい）。新しく文の中にリンクを置く所は、下線の対象（`.lead` `.inline-list` `.prose`）に入っているかを見る
- 単独で置くリンクを足したら、指の端末で 44px に広げる一覧（`pointer: coarse` の節）にも足す
- 押せる物（リンク・ボタン）に `aria-hidden` や `tabindex="-1"` を付けない。飾りに見えても、押せるならキーボードと読み上げでも使えるようにする
- 見出しの順は h1 から始める。画面から隠した見出しを h1 より前に置かない
- 長い本文（プロンプト全文など）と操作が同じ画面にあるときは、操作を先に置く（スマホで最初の画面に入るように）
- 題名に添える日付は、題名の後ろに続けず、別の列（記事の一覧では左）か下の行に置く（続けて書くと、日付の途中や 1〜2 字だけが次の行に落ちる）
- 一覧に文を足す前に、絵・並び・詳細ページで足りないかを考える（2026-12-23）

上の 6 点（文の中のリンク〜日付の行）は、2026-12-21 に外部の AI（見た目と使いやすさの担当）のレビューで直した所から、次も同じ指摘を受けないように足した。

避ける形：

- グラデーション・影（右下の Ask AI ボタンを除く）・光るカード
- 青をリンク以外に使う（ボタンも文字色で描く）
- 同じ角丸・同じ枠の箱を、すべての部品に使う（表紙は箱を使わず線で区切る）
- 選択中や強調の印に「左の色帯」
- 小さなラベルを英大文字で組む
