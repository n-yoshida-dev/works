---
title: required-income
short: 必要な年収を年ごとに計算
summary: 家・車・子の大学・老後など、家族のやりたいことを入れると、全部かなえるのに必要な世帯年収を年ごとに計算するアプリ。計算はブラウザの中だけで行い、入れた数字は外へ送らない。
repo: https://github.com/n-yoshida-dev/required-income
site: https://n-yoshida-dev.github.io/required-income/
visibility: public
audience: anyone
status: active
period: 2026-08 〜
stack: [React, TypeScript, Vite, React Router, Zod, Vitest, Playwright, GitHub Pages]
featured: true
vibeCoding: true
roles:
  decided: 何を見せるアプリにするか、画面の案、暮らしの前提
  ai: コード、計算、税率などの制度の調査
  checked: 画面の言葉と使い方、仮に置いた値
order: 4
systems: [ai-assisted-development]
highlights:
  - 失敗：前の画面は、開いてすぐ見たい答えが埋もれていた
  - 判断：毎日ながめる 3 つの画面に作り直した
  - 税率などの数値は、出典と確認日を付けて管理
---

最初は、足りない額を副業でいくら埋めるかを出す作りで、いちばん見たい「年収がいつまでにいくら要るか」が埋もれていました。
そこで 2026-11-16 に、開いてすぐ次に要る年収が見える形へ作り直すと決めました。

スマホで開いて毎日ながめる使い方を考えて作っています。画面は「ながめる」「計画」「見直す」の 3 つで、
目標を外す・時期をずらす・副業を足すといった条件を試してから計画に反映できます。

制度・税率などの外部由来の数値はコードに直書きせず、出典と確認日付きの JSON に分離しています。
計算ロジックは純粋関数として切り出し、単体テストと E2E テスト（通しテスト）で守っています。実データはリポジトリに入れません。
