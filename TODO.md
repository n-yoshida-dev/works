# TODO

SessionStart フックが `##` 見出しごとに `- [x]` / `- [ ]` を数えて進捗表を出し、`- [ ]` の行を 12 件まで（公開の節の分を先に）提示する。**この記法を崩さないこと。**
着手順に並べる。上ほど先にやる。1 タスク = PR 1 本。タスクには「完了条件：」の行を付ける。

タスクの ID（T6 など）と中身は ops の `業務/成果物公開/docs/2026-10-20-制作活動ハブとキャリアプロフィールの分離計画.md` 4 節（Claude が書いた計画。判断 9 点は本人が承認済み）。
完了条件の言葉も多くは Claude が計画から書いたもので、本人が言い回しに合意したものではない。

## フェーズ1：初期化

- [x] 前身のサイトから必要なファイルだけを写し、Skills / Journey を外して CI を通す（T6）
  完了条件：`main` のどのコミットも作者が noreply だけ。`git grep` でキャリア系の禁止語（計画文書 3-9 の 14 語）が、禁止語スキャンの定義とテスト以外で 0 件。CI 緑

## フェーズ2：ハブの中身

- [x] 型とナビ：`kind: 'app' | 'tool'` の追加、`SECTIONS` に Tools、Tools の一覧と詳細、`/articles` → `/writing`。残った Skills・Journey・年表の CSS を消す。画面を触るので `DESIGN.md` を今ある決まりから作る（T7）
  完了条件：`npm run build` が通り、`dist/` に `tools*` と `writing*` があり、`skills*`・`journey*`・`articles*` が無い。`DESIGN.md` があり `apps-workflow:look` の「B 毎回の点検」を通っている
- [x] 文面：`profile.md` の一言・要点 3 行・短い本文、`llms.txt` / `llms-full.txt` の節、Ask AI の依頼文、OG 画像の文言（今は「Skills」が残っている）（T8）
  完了条件：本人が文案に OK。`llms.txt` に Skills / Journey の行が無く、OG 画像に「Skills」が無い
  結果：本人のレビューで要点 3 行と一言をやめ、各節の見出しの下に 1 行の説明を置いた。サイトの名前はコンペのあと「works」に（`logs/decisions.md` 2026-10-22・23）。2026-10-23 に本人が仕上がりに OK
- [x] 検査：禁止語にキャリア系の語を足す、`scripts/check-dist.mjs`（ビルド後の `dist/` 全体を検査）を作って CI に入れる、`check-home.mjs` の 3 点を今のトップ（名前と持ち主の行・Projects・Systems）に合わせて見直す（T9）
  完了条件：CI に `check-dist` が入り、わざとキャリア系の禁止語を書いたテストで落ちる
  結果：`check-home.mjs` は T8 の時点で今のトップに合っていたので直していない
- [x] Tools の中身：`claude-code-toolkit.md` を足し、`photo-prompt-builder.md` の visibility を public に直す。`app-template.md` の本文の「このサイトもこのテンプレートから作りました」を事実に合わせる（このサイトは前身から写した）。`claude-plugins.md`・`app-template.md` の `kind: tool` は T7 で済んだ（T10）
  完了条件：`/tools` に 3 件。`check:repos` の食い違いが 0
  結果：`check:repos` は T11 で作るので、同じ突き合わせを `gh repo view` で手で回して 12 件すべて一致を確かめた
- [x] 検算スクリプト `check:articles`（Qiita と `articles.json` の突き合わせ）・`check:repos`（`repo` の URL と visibility の突き合わせ）。CI には入れない（T11）
  完了条件：手で回して、Qiita の未掲載の記事と visibility の食い違いが一覧で出る
  結果：2026-10-24 に回して、Qiita の未掲載 4 本・visibility の食い違い 0 件
- [x] 文書の書き直し：README・CLAUDE.md・PLAN・SPEC を新しい方針で書き、前身の判断台帳から引き継ぐ決定を要約して `logs/decisions.md` に移す。前身の名残（`.gitignore`・`.prettierignore` の `dashboard/`・`docs/design-candidates/`、コメントの `docs/design-candidates/` への参照、`src/lib/ask.ts` 冒頭の「区分」）も片付ける（T12）
  完了条件：`SPEC.md` が前身を参照せずに読める。`git grep` で計画文書 3-9 の禁止語が、禁止語スキャンの定義とテスト以外で 0 件
  結果：`.prettierignore` の `docs/design-candidates/**/*.html` は、このリポジトリに名前のコンペの見本の HTML があるので残した。`ask.ts` の「区分」は T8 で消えていた

## フェーズ3：公開

公開の条件（計画文書の T13・T14 の完了条件から Claude が書いた。本人には未確認）：

1. 本番 URL でトップ・Projects・Tools・Systems・Writing・Ask AI が開ける
2. HTML・Markdown 版・`llms.txt`・`llms-full.txt`・サイトマップのどこにもキャリアの情報が無い（`check-dist` と `curl`）。3 つの AI が Ask AI でキャリアの情報を答えない
3. README に、何のサイトかと更新の仕方がある

- [x] 本人がリポジトリを Public に切り替える（Claude はフックで止まる。フェーズ2 が終わってから）
  完了条件：`gh repo view n-yoshida-dev/works --json visibility` が PUBLIC
- [x] 本人が Vercel に新しいプロジェクト `n-yoshida-works` を作る（Import → プロジェクト名 → Deploy）（T13）
  完了条件：本番ドメインが 200。GitHub に `vercel[bot]` の deployment が付く
  結果：本番は https://works-eta-rosy.vercel.app 。トップ・各一覧・`/ask`・AI 向けファイルが 200。`vercel[bot]` の記録は deployments ではなく main の先端のコミットの状態（Vercel success）に付いた（2026-10-28）
- [x] 本番で公開の条件の 1・2 を確かめる。撮影（375px・1280px）と `curl` は Claude、3 つの AI で Ask AI を試すのは本人（T14）
  完了条件：`curl` で `/llms.txt` `/llms-full.txt` `/sitemap-0.xml` にキャリア系の語が無い。3 つの AI がキャリアの情報を答えない
  結果：Claude の分は 2026-10-28 に済み。本番の 48 ファイル（HTML 23 ページ・Markdown 版・llms・サイトマップ）を `check-dist` の規則で調べて 0 件、`/skills` `/journey` `/articles` は 404、撮影ははみ出し・エラー・外部への通信 0（比較ページ https://claude.ai/artifact/J5C852szsySycHrGAEVxm6 ）。
  同じ日に本人が 3 つの AI で試し、どれもキャリアの情報を答えなかった。ChatGPT と Claude は `llms.txt` を出典に挙げて答えた。Gemini は出典が無く、サイトに無い作品も挙げた（公開後の改善に 1 行）
- [x] 外部の参照を新しい URL に：GitHub の homepage 欄、ops の成果物公開の工程 8 と成果物台帳、ops のプロジェクトの記録（当時は Beads の epic。Beads は 2026-10-29 にやめた）（T15）
  完了条件：`gh repo view n-yoshida-dev/works --json homepageUrl` が本番 URL。ops の文書に旧 URL が無い
  結果：2026-10-28 に works の homepage を https://n-yoshida-works.vercel.app に、portfolio の homepage を空にした（計画文書の T15 の行どおり）。
  ops の工程 8・成果物台帳（works を A-14 に足し、portfolio を保存用に）を直して ops に commit。ops のプロジェクトの記録（旧 ops-ei4）を公開済みに直し、portfolio の公開 URL の食い違いを直す頼みごと（旧 ops-urz.33）は、portfolio の homepage 欄を空にしたので論点でなくなり閉じた。
  旧 URL が残るのは ops の分離計画の調査記録と日々の作業メモだけ（当時の記録なので直していない。計画の進み具合の表は ops の横断タスク管理が直す決まり）

## 公開後の改善

（公開の条件に当たらない改善を 1 行ずつ置く。合計に含めない）

- [x] 開発ダッシュボードを足すか決める（前身にはあった。`apps-workflow:dashboard`）
  結果：2026-10-28 に本人が作らないと決めた（`logs/decisions.md` 2026-10-28）
- [x] トップで同じ形の箱（外部リンク・Projects・Tools・Systems）が続くのを変えるか（T7 の点検役の好みの問題。待ち：W1）
  結果：本人が案 F（全部を線の一覧に）を選んだ。一覧ページはカードのまま（`logs/decisions.md` 2026-11-10）
- [x] 押す所の大きさ（上部の目次・カードのリンク・パンくずが 24〜27px で、44px に届かない）と、hover の見た目が `@media (hover: hover)` の外にある点（T7 の点検の気づき。前からある形。待ち：W2）
  結果：スマホだけ、押せる範囲を見えない面で上下 44px に広げた。マウスを乗せたときの見た目は `@media (hover: hover)` の中に移した（2026-11-11）
- [x] OG 画像の最後の行（節の名前を等幅・リンクの青・中点でつないだ行）が DESIGN.md の「青はリンクだけ」に反する。消すか薄い文字色にするか（T8 の点検役。前からある形で、本人は 2026-10-23 にこの画像を見て OK。待ち：W3）
  結果：本人が案 B を選び、最後の行を薄い文字色にした（`logs/decisions.md` 2026-11-13）
- [x] 表紙の目次の「About」を押すと名前と持ち主の行しか無い表紙に着く。目次の名前か行き先を変えるか（T8 の点検の気づき）。スマホの表紙の目次の最後の行の下に線が無い点も（待ち：W4）
  結果：本人が案 B を選び、表紙の目次から About を外して 5 項目にした。スマホでは最後の行の下に線を引いた（`logs/decisions.md` 2026-11-13）
- [x] `claude-plugins.md` の中身の表を今の apps-workflow 2.0.0 に合わせる（進捗表は todo-progress に移り、スキルは 7 つ。highlights の「フック 3 つ・スキル 4 つ」も古い）（T10 で気づいた）
  結果：2.2.0 に合わせた（フック 4・スキル 7・エージェント 2。進捗表は依存の todo-progress の行にした）
- [x] `check:articles` の未掲載 4 本は、わざと載せていない記事のため毎回出る。載せない記事を除く仕組みを作るか（除く一覧を公開リポジトリに書くと題名が公開される点に注意）（T11 で気づいた）（待ち：W7）
  2026-11-14 の調べ：わざと載せていない 4 本はどれも、サイトに載せた最も古い記事より前に書いた物だった
  結果：サイトの最も古い記事より前に書いた記事は数えないようにした（道具の中の話なので、W7 を取り下げて Claude のおすすめで進めた。`KNOWLEDGE.md` 2026-11-15）
- [x] Qiita に 2026-10-23・11-08・11-13 に出した 3 本（Gmail の仕分け・Todoist の整理・TODO の進捗のプラグイン）がサイトに無い。載せるか決める（2026-11-14 の `check:articles` で気づいた。ops の工程 8 からの PR は来ていない）
  結果：本人が「載せる」とした。プラグインの記事は連載「AI と進める個人開発」に、Gmail と Todoist の記事は新しい連載「毎日の作業を AI に任せる」に入れた。月が 9 か月に増えてスマホのトップの図の月の見出しが折れたので、年を最初の月と 1 月だけに置く 2 段にした（2026-11-15）
- [x] Vercel のプロジェクト名が `works`（ドメインは `works-eta-rosy.vercel.app`）で、判断台帳 2026-10-20 の `n-yoshida-works` と違う。名前を直すか、台帳を今の名前に合わせるか（T13 で気づいた。Vercel のデプロイ記録のリンク先が `/works/` だった）
  結果：本人が `n-yoshida-works.vercel.app` をドメインに足した。プロジェクト名は `works` のまま（`logs/decisions.md` 2026-10-28）
- [x] 広い画面（1600px 以上で Projects が 3 列）のトップのカードが 5 枚で 1 枠空く。`homeWide` の作品を 1 件足すか、3 列でも 4 枚に戻すか（2026-10-28 に AI Study Coach を外して `homeWide` が `ops` だけになった）
  完了条件：1600px 以上の幅で撮ったトップの Projects に空いた枠が無い
  結果：トップを一覧にしたので 3 列が無くなり、空く枠も無くなった。`homeWide` も外した（2026-11-10）
- [x] Gemini の Ask AI の答えが、サイトの全文ではなく別の情報（GitHub・Qiita など。Claude の推定）から作られていた。出典が無く、サイトに無い作品（経費申請の Web アプリなど）を挙げた。貼り付けた文に全文が入っていたか（コピーの失敗か）、全文があっても Gemini が使わなかったのかを確かめる（T14 で気づいた）（待ち：W5）
  2026-11-13 の調べ：本番の Gemini のボタンは全文（24,379 字）を正しく写していた。経費申請のアプリは公開リポジトリにもサイトの全文にも無い。出どころは Gemini の、使う人の過去の会話を覚える機能と Claude は推定
  結果：本人の見立ては、経費申請のアプリは OrgFlow（申請・承認のワークフロー API）のことで、過去に何度も Gemini で Ask AI を試した記憶が残っていたというもの。本人が案 A を選び、3 つの AI 共通の答え方の指示に「前の会話の記憶を使わない・作品は出典にある名前で挙げる」を足した（`logs/decisions.md` 2026-11-13）
- [x] 前身の TODO の保留 7 件（文面の細かいレビュー・自動取得・独自ドメイン・analytics・RAG）を、ここでやるか仕分ける（待ち：W8）
  結果：本人が案に「OK」。やめる 4 件（スキルの自動生成・GitHub と Qiita の自動取得・自前の AI チャット）、保留 3 件（H2〜H4）（`logs/decisions.md` 2026-11-15）
- [ ] Qiita のプロフィールに本番の URL を載せるか（本人の画面の操作。計画文書の T15 で「載せるなら新 URL」とされた分）
- [x] 2026-12-20 の GitHub の片付け（習作 3 件と ai-study-coach の削除、claude-plugins・app-template の非公開化）に合わせて載せ方を直す（ops の片付け案の「works は 7 か所」。本人が案に OK）
  完了条件：本番で、life-plan-simulator が公開中の required-income のカードになり、ai-use-cases が載り、過去の練習の欄が無く、休止中の 2 件が一覧の下にあり、OrgFlow が休止中で ADR 40 本、claude-plugins・app-template が Private
  結果：過去の練習の欄と life-plan-simulator の古い URL は、`vercel.json` で新しい行き先へ転送する。公開したら足す 2 件は保留 H5
- [ ] photo-prompt-builder のカードを今に合わせる（GitHub Pages で公開中なのにサイトのリンクが無く、状態が「一時停止」。GitHub の説明は「写真は扱わない」で、本文の「写真はブラウザ内でプレビュー」と合わない。2026-12-20 の片付けで気づいた）
  完了条件：カードにサイトのリンクがあり、状態と本文が今のリポジトリの README と合っている

## 確認待ち（本人）

ユーザーの回答が要るもの。書式は `~/.claude/CLAUDE.md`「TODO.md」の節（`- [ ] W<番号>【判断】|【レビュー】|【作業】<中身>（頼んだ日 YYYY-MM-DD）` と、次の行に「やってほしいこと：」）。
2026-10-29 に Beads の付箋をやめ、人間待ちはここだけに書く。番号はこのリポジトリの中で使い回さない（W＝確認待ち、H＝保留）。

- [x] W1【判断】トップで同じ形の箱が続く所を、A 今のまま・E 箱は Projects だけ（Tools・Systems・外部リンクを線の一覧に）・F 全部を線の一覧に、のどれにするか（ほかに B Tools だけ一覧・C 外部リンクだけ線・D B と C の両方）（頼んだ日 2026-11-10）
  やってほしいこと：比較ページ https://claude.ai/artifact/HETzmmVz1SZ3wyD7hvKiiq の画面を見て、A〜F のどれか 1 文字で返す → 答え：F（全部を一覧に）。途中で、E 案（Projects だけ箱）はデザインの統一性が無いのではと本人が指摘し、F を足して選んだ
- [x] W2【判断】スマホで押せる範囲を 44px に広げる案（見た目の文字や並びはほぼそのまま。上部の目次は行の間が少し広がる）でよいか（頼んだ日 2026-11-11）
  やってほしいこと：比較ページ https://claude.ai/artifact/DgvLysPzFRbZFVfUq8rpZZ の前後の画面を見て、「OK」か「困る」と返す → 答え：OK
- [x] W3【判断】リンクを貼ったときに出る画像（OG 画像）の最後の行を、A 今のまま（青）・B 薄い文字色に・C 消す（残りを上下の中央に寄せる）のどれにするか（頼んだ日 2026-11-13）
  やってほしいこと：比較ページ https://claude.ai/artifact/KJRyr3UDtEkLabdPmK33JV の 3 枚を見て、A・B・C のどれか 1 文字で返す → 答え：B（薄い文字色）
- [x] W4【判断】表紙の目次の「About」を、A 今のまま（押しても表紙から動かない）・B 表紙の目次から外す・C 行き先を表紙のすぐ下の外部リンクにする、のどれにするか（頼んだ日 2026-11-13）
  やってほしいこと：比較ページ https://claude.ai/artifact/Vn7HcnktSMHZcHXpyHXxxb の 3 段を見て、A・B・C のどれか 1 文字で返す → 答え：B（前身のサイトの About の枠が無くなり名前だけ残ったのだろうから、消せばよい、という要旨）
- [x] W5【判断】Ask AI のプロンプトに「前の会話や記憶の情報は使わず、本文にある作品だけを挙げる」の 1 文を足すか（A 足す・B 何も変えずに閉じる）（頼んだ日 2026-11-13）
  やってほしいこと：A か B の 1 文字で返す → 答え：A（1 文足して OK）
- [x] W7【判断】`check:articles` で毎回出る、わざと載せていない古い 4 本をどう扱うか。A 今のまま・B サイトに載せた最も古い記事より前の記事は見ない・C 除く記事の一覧を非公開の ops に置いて読む（頼んだ日 2026-11-14）
  やってほしいこと：A・B・C のどれか 1 文字で返す → 答え：なし（本人は説明では何の話か分からなかった。製品の中身でない道具の話なので、2026-11-15 に Claude が取り下げて B で進めた）
- [x] W8【判断】前身の保留 7 件の仕分けの案：やめる 4 件（スキルの自動生成・GitHub の自動取得・Qiita の自動取得・自前の AI チャット。どれも今の方針で決め済み）、保留 3 件（独自ドメイン・アクセス数の計測・文面の細かいレビュー）（頼んだ日 2026-11-15）
  やってほしいこと：この仕分けで「OK」か「困る」と返す → 答え：OK

## 保留

- [ ] H1 〜条件：本人が試す気になったとき　直した Ask AI のプロンプトを、本番の「Gemini（コピーして貼り付け）」で 1 回試す（元は W6。2026-11-14 本人が一旦飛ばすとした。やらないかもしれない）
- [ ] H2 〜条件：今の URL（n-yoshida-works.vercel.app）で困ったとき　独自ドメインを取る（費用がかかる。前身の保留から移した）
- [ ] H3 〜条件：見に来る人の数を知りたくなったとき　アクセス数の計測を足す（個人を追わない物を選ぶ。前身の保留から移した）
- [ ] H4 〜条件：本人が全体を見直す気になったとき　サイトの文章の細かい見直し（前身で気にしていた文は作り直しで消えた。前身の保留から移した）
- [ ] H5 〜条件：when-to-buy か bike-look-3d を公開したとき　そのアプリのカードを Projects に足す（2026-12-20 の片付け案の W6。公開していないうちは足さない）
