---
title: app-template
kind: tool
short: 自作アプリのひな形
summary: 自作アプリを新しく始めるときに使う、ひな形のリポジトリ。開発の文書・自動検査（CI）・Claude Code の設定が最初から入っている。
repo: https://github.com/n-yoshida-dev/app-template
visibility: private
audience: self
status: active
period: 2026-09 〜
stack: [GitHub template, GitHub Actions]
featured: false
vibeCoding: true
order: 25
systems: [ai-assisted-development]
highlights:
  - 計画・仕様・タスク・引き継ぎ・判断の記録の文書がそろっている
  - 画面とサーバーのどちらがあるかを見て、必要な検査だけが動く
  - パスワードなどの秘密情報が混ざっていないかも検査する
---

PLAN / SPEC / TODO / KNOWLEDGE / HANDOFF / 判断台帳のひな形と、`frontend/` `backend/` の有無を見て自動でジョブを出し分ける CI、
秘密情報の混入を検査するジョブを持ちます。新しい自作アプリは、このテンプレートから `gh repo create --template` で作ります。
