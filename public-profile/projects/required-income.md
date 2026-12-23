---
title: required-income
tagline: やりたいことを全部やるには年収がいくら要るかを、年ごとに計算してながめるアプリ
short: 必要な年収を年ごとに計算
summary: 家・車・子の大学・老後など、家族のやりたいことを入れると、それを全部やるにはいつの時点で世帯年収がいくら要るかを年ごとに出し、毎日ながめられるようにするアプリ。計算はブラウザの中だけで行い、入れた数字は外へ送らない。
repo: https://github.com/n-yoshida-dev/required-income
site: https://n-yoshida-dev.github.io/required-income/
visibility: public
status: active
period: 2026-08 〜
stack: [React, TypeScript, Vite, React Router, Zod, Vitest, Playwright, GitHub Pages]
featured: true
vibeCoding: true
order: 4
systems: [ai-assisted-development]
---

スマホで開いて毎日ながめる使い方を考えて作っています。画面は「ながめる」「計画」「見直す」の 3 つで、
目標を外す・時期をずらす・副業を足すといった条件を試してから計画に反映できます。

制度・税率などの外部由来の数値はコードに直書きせず、出典と確認日付きの JSON に分離しています。
計算ロジックは純粋関数として切り出し、単体テストと E2E テスト（通しテスト）で守っています。実データはリポジトリに入れません。
