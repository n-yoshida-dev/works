# works

Naoki Yoshida の制作活動ハブ（公開サイト）。自作アプリ・開発支援ツール・開発と学習の仕組み・技術記事を紹介する。
Astro の静的サイトで、コンテンツは `public-profile/` の Markdown / JSON。構成と運用は `README.md`。

共通の決まり（始めに読む物・文書の役割・進め方・Git・個人情報）は `../CLAUDE.md`。自動で読まれる。ここには、このアプリだけの決まりを書く。

## 守ること

- **このサイトはキャリアの情報を載せない。** これまでの仕事の内容・技術の到達度の評価・取得した認定は、別の非公開の置き場で扱う。
  ここからそこへのリンク・案内文は書かない（リンクは向こうからここへの一方向）。置き場の名前もこのリポジトリに書かない
- **このリポジトリは公開する前提。** `public-profile/` にも開発ドキュメント（TODO・HANDOFF・decisions・指示書）にも、「一般公開して問題ない情報」以外を書かない。
  線引きは `README.md`「公開してよい情報の線引き」。`npm run lint`（禁止語スキャン）がヒットしたら**書き直す**。許可リストは作らない
- **ユーザーの発言の原文を文書に写さない。** 要旨にとどめる（`../CLAUDE.md`「個人情報の取り扱い」）。原文を残したいときは ops に置き、ここには「ops に記録」とだけ書く
- **非公開リポジトリ（personal-ai-context / study / ops / writing ほか）の中身をコピーしない。** 参照するのは「存在と目的」まで。
  固有名詞（会社名・製品名・案件名・家族・地名）はスキャンで拾えないので目視で確認する
- **旧サイトの仕様と判断は `SPEC.md` と `logs/decisions.md` の要約を見る。旧サイトの文書は写さない**
- **コンテンツの正本は `public-profile/`。** ページ側（`src/pages/`）に文章を直書きしない。見出し・説明文などの定型文だけを置く
- **`public-profile/` と節の説明の文面を書く・直したら、`README.md`「文面の書き方」の点で読み直す**（2026-12-21 の外部のレビューで受けた指摘をまとめた物）
- **HTML は人間向けに短く、Markdown 版・llms.txt は AI 向けに詳しく。** 長い本文は `highlights`（要点 3 行）を書いて HTML では畳み、Markdown 版は全文のまま
- **frontmatter の項目を増やすときは `src/content.config.ts` と `README.md`「コンテンツの更新」を同時に直す**
- **ライブラリを増やさない。** 素の CSS、JavaScript は Ask AI のコピーと目次のスクロール監視だけ。追加するなら `KNOWLEDGE.md` に理由を書く
- `frontend/` `backend/` には分けない（サイトがリポジトリ直下）。そのため apps-workflow の `check-edited.sh` は効かない。編集後は `npm run typecheck` を、コミットの前は README の「CI と同じ検査」を自分で回す
- git の作者メールは noreply（`git config user.email` をこのリポジトリに設定済み）。Gmail で commit しない
