---
title: Reading Log
tagline: 毎週 AI が読書記録と自分の長期コンテキストを読み、次に読む 1 冊を提案する読書管理システム
short: 次に読む 1 冊を毎週提案
summary: GitHub を正本にし、ChatGPT から本を追加して GitHub Pages で読書状況を見る読書管理システム。毎週 ChatGPT の定期タスクが読書記録と自分の長期コンテキスト（Personal AI Context）を読み、読む順番を決め直して次の 1 冊を理由付きで提案する。
repo: https://github.com/n-yoshida-dev/reading-log
site: https://n-yoshida-dev.github.io/reading-log/
visibility: public
status: active
period: 2026-08 〜
stack: [Markdown, Jekyll, GitHub Pages, ChatGPT Projects]
featured: true
order: 3
systems: [reading-system, personal-ai-context]
highlights:
  - アプリは作らず、GitHub と ChatGPT の組み合わせで「仕組み」だけを作った
  - 毎週 ChatGPT が読書記録と自分の長期コンテキストを読み、読む順番を決め直して次の 1 冊を提案する
  - 完読を目的にしない。拾い読み・中止も正常な完了とし、同時に読むのは 2 冊まで
---

## 何を作っているか

本の書誌情報・進捗・メモ・感想・読了後のアクションを、1 冊 1 Markdown ファイルで管理するリポジトリです。
アプリを作ったのではなく、**GitHub と ChatGPT を組み合わせて「仕組み」だけを作りました。**

## 使い方

- **追加**：読みたい本は、ChatGPT の読書管理プロジェクトで追加を頼む（本の画像は Amazon のページの画像 URL を渡す）。AI が Markdown を書いて GitHub に反映する
- **閲覧**：読書状況は、Markdown の更新に合わせて自動で作り直される GitHub Pages（Jekyll）で見る
- **週次レビュー**：毎週 ChatGPT の定期タスクが読む順番を決め直し、次に読む 1 冊を提案する（下の節）

## 週次レビュー（次に読む 1 冊を決め直す）

毎週 ChatGPT の定期タスクが、次の順で動きます（2026-10-04 から）。

1. **読書記録を読む**：全冊の記録・前回のレビュー・未処理の受け箱（inbox）を読み、受け箱の中身を対応する本へまとめる
2. **今の優先課題をつかむ**：自分の長期コンテキスト（非公開。[Personal AI Context System](/systems/personal-ai-context)）と、直近 7 日の ChatGPT との会話を読む。
   長期コンテキストは読むだけで、この処理では書き換えない
3. **全冊を評価し直す**：未読・読書中・一時停止中の本を、目標への効果、進行中の課題への直結度、読みかけを終える価値、今週使える時間、
   前の本のやり残したアクション、読む時期、似たテーマの重複といった観点で毎週見直す。順位を変えたら理由を、変えなかったら維持した理由を書く
4. **公開の読書記録に書く**：週次レビューに、次に読む 1 冊（必要なら代わりの 1 冊）・上位 3 冊・順位を変えた理由・今週やる小さな一歩を書き、読む順番を更新する

## 読み方の決まり

- **完読を絶対視しない**。ステータスに `skimmed`（拾い読みで完了）と `abandoned`（中止）を正常な完了として持つ。同時に読むのは 2 冊まで
- **読了後のアクションは 1〜3 件に絞る**。期限・完了条件・実行結果を持たせ、完了時は学びを追記する

AI に守らせているルールと、公開・非公開の分け方は [Reading System](/systems/reading-system) にまとめています。

## 自分でも使いたい人へ（ひな形）

本の記録を空にした同じ仕組みを、ひな形のリポジトリ [reading-log-template](https://github.com/n-yoshida-dev/reading-log-template) として公開しています（2026-11 〜）。
GitHub の「Use this template」で自分のリポジトリを作り、ChatGPT のプロジェクトに指示を貼れば始められます。
カテゴリと目標は自分で決められ、目標は公開されない ChatGPT のプロジェクトの指示に書きます。
