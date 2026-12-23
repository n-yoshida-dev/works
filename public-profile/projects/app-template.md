---
title: app-template
kind: tool
tagline: 開発文書のひな形・CI・Claude Code の設定を含む、自作アプリ用のテンプレートリポジトリ
short: 自作アプリのひな形
summary: 自作アプリを新しく始めるときのテンプレートリポジトリ。開発ドキュメントのひな形、CI、Claude Code の設定を含む。
repo: https://github.com/n-yoshida-dev/app-template
visibility: private
status: active
period: 2026-09 〜
stack: [GitHub template, GitHub Actions]
featured: false
vibeCoding: true
order: 25
systems: [ai-assisted-development]
---

PLAN / SPEC / TODO / KNOWLEDGE / HANDOFF / 判断台帳のひな形と、`frontend/` `backend/` の有無を見て自動でジョブを出し分ける CI、
秘密情報の混入を検査するジョブを持ちます。新しい自作アプリは、このテンプレートから `gh repo create --template` で作ります。
