# 引き継ぎ

`/apps-workflow:handoff` で更新する。**次のセッションが最初に読むファイル。**

**ここには「今どこにいるか」だけを書く。目安 40 行。履歴を積まない。**

| 書きたくなったこと | 行き先 |
|---|---|
| 決めたこと・理由・却下した案 | `logs/decisions.md`（`/decide` で追記） |
| ハマったこと・落とし穴・技術的な選択の理由 | `KNOWLEDGE.md` |
| やること・ユーザーへの確認待ち | `TODO.md` |
| やったこと | 書かない。`git log` と PR が持っている |
| 毎回守る手順・環境の注意 | `CLAUDE.md`（短く）か `.claude/rules/` |

## 進捗

```
進捗（TODO.md より自動集計・2026-12-28） / Progress from TODO.md

                     完了率  残り/全体  フェーズ   (done %, open/total, phase)
████████████████████  100%     0 / 1     フェーズ1：初期化
████████████████████  100%     0 / 6     フェーズ2：ハブの中身
████████████████████  100%     0 / 4     フェーズ3：公開
████████████████████  100%     0 / 11    合計 / Total
公開まで残り 0 件（上から「フェーズ3：公開」の節まで） / 0 open until release
回答待ち：2 件（回答済み 17 件） / Waiting: 2 open, 17 answered
保留（合計に含めない）：3 件（済み 0 件） / On hold (not in total): 3 open, 0 done
公開後（合計に含めない）：1 件（済み 36 件） / After release (not in total): 1 open, 36 done

前回の区切り（2026-12-28）から：完了 +0 件、タスクの数 +0 件 / Since last checkpoint (2026-12-28): done +0, tasks +0
```

## 現在地

- フェーズ：**公開済み（2026-10-28）。今は「公開後の改善」**。フェーズ3 まで全部終わった。仕様は `SPEC.md`、判断は `logs/decisions.md`（前身から引き継いだ判断も末尾に要約済み）
- CI は `dist/` 全体の禁止語（`npm run check:dist`）と、決めた見せ方が崩れていないか（`npm run check:look`。2026-12-23）も見る。手で回す検算は `check:articles`・`check:repos`（README「開発」）
- サイトの名前は「works」、表紙は名前・持ち主の行（Yoshida / n-yoshida-dev）・目次だけ（`logs/decisions.md` 2026-10-22・23）。表紙の目次は About を除く 5 項目（2026-11-13）
- トップの節は About / Projects / Tools / Systems / Writing / Ask AI。Projects は 12 件（主な 8 件：OrgFlow・skill-matrix・メールの仕分け・Reading Log・required-income・いつかお・bike-look-3d・ai-use-cases。トップの段では先頭に並ぶ。段は 10 件までなので、最後の babyfood-check と home-site-finder は一覧ページだけに出る）、Tools は 3 件（claude-code-toolkit が Public、claude-plugins・app-template は 2026-12-20 から Private）。載せ方は 2026-12-20 に GitHub の片付けに合わせた（`logs/decisions.md`）
- 見た目の決まりは `DESIGN.md`。画面を触る前に読む
- 計画の全体は ops の `業務/成果物公開/docs/2026-10-20-制作活動ハブとキャリアプロフィールの分離計画.md` 4 節。このリポジトリの分（T6〜T15）は済んだ。T16（旧 Vercel を works へ転送）は 2026-10-29 にやめた（本人の判断。旧サイトはまだ誰にも見られていないので転送は要らない）。
  T17 も同じ日に済んだ（本人が旧 Vercel プロジェクトを削除し、portfolio を Archive にした）。計画の残りは無い
- リポジトリは Public（2026-10-25 に本人が切り替え）
- 本番は https://n-yoshida.dev （2026-12-26 に本人が決めた。`logs/decisions.md`）。ドメインの管理は Cloudflare、置き場所は Vercel（プロジェクト名は `works`）で、Cloudflare Workers へ移す途中（`logs/decisions.md` 2026-12-28）。前の `n-yoshida-works.vercel.app` は同じパスへ転送する（`vercel.json`）。main へのマージで自動でデプロイされる。デプロイごとの URL はログインが要るので、確かめるのは本番のドメイン
- `llms.txt` のリンク・canonical・OGP・サイトマップは、`astro.config.mjs` に書いた本番の URL を指す
- GitHub の homepage 欄・ops の成果物公開の工程 8 と成果物台帳（A-14）は本番の URL を指す（T15）。プラグインや記事を公開したら、ops の工程 8 からこのリポジトリに PR が来る
- 前身のサイトの文書（`../portfolio`。非公開の保存用）は読んでよいが写さない。ふだんは読まなくてよい
- 進め方：ユーザーの判断が要らない作業は、PR ごとに止まらず続けて進める（2026-10-23 本人が、判断の要らない作業は自動で進めてよいとした）
- トップの表紙のすぐ下は自己紹介と代表作 3 件。その下は Projects・Tools・Systems・Writing の 4 段（件数と、小さく並べた中身）だけで、全部は一覧ページに置く（2026-12-23。`logs/decisions.md`）。一覧ページは線の絵・題名・一言だけで、枠なしの 2 列。Projects の「そのほか・実験」だけは 1 行 1 件（2026-12-23）
- 詳細ページはどれも、要約・絵・要点を先に見せ、本文は畳む（2026-12-23。`logs/decisions.md`）
- 2026-12-21 に外部の AI 2 つ（Astra：見た目と使いやすさ、Neon：文面）のレビューを受け、決まりを変えずに直せる所を直した。決まりを変える指摘 8 件は `TODO.md`「公開後」。うち Gemini のコピー失敗の知らせは 2026-12-22 に入れ、残りの 7 件も同じ日に本人の OK をもらって入れた（`logs/decisions.md` 2026-12-22）
- 検索向けの情報（題名の一言・構造化データ・`robots.txt`）は `src/lib/seo.ts` が作る（2026-12-25。`SPEC.md` §2）
- 作品のページの「この作品の記事」は、`articles.json` の `projects` に作品の slug を書くと出る。note の記事はここにだけ出し、記事一覧には載せない（2026-12-25。`logs/decisions.md`）
- 2026-12-26 に、外部の AI に 7 つの立場の役で見てもらったレビューの直しを入れた（見出しのリンク・使える物かの札・短い日本語の説明・判断とコードとテストへのリンク・架空のデータの見本）。PR 60〜64（`logs/decisions.md` 2026-12-26）
- 確認待ちは `TODO.md`。Qiita のプロフィールに URL を載せるかは本人の任意（`TODO.md`「公開後」）

## 次セッションで最初にやること

1. Workers への移行の続き。`TODO.md` の W20（リポジトリをつなぐ）が済んだら、`works.yoshida-apps.workers.dev` で中身を確かめ、`wrangler.jsonc` に n-yoshida.dev を足す PR で行き先を切り替える
2. `TODO.md`「確認待ち」の W13（Google の検索への登録）の答えが来ていれば、もらった 1 行を `src/layouts/Base.astro` の `<head>` に入れる。ほかは本人の任意の 1 件（Qiita のプロフィールに URL を載せるか）と、条件つきの保留（H1・H3・H4）だけ。条件に当たる物が出ていないかを見る

`TODO.md` の先頭と一致させる。書くのは最初の一手だけで、一覧は `TODO.md` が持つ。
