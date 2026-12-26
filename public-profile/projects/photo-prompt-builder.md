---
title: photo-prompt-builder
short: 写真加工のプロンプトを組み立て
summary: 思い出の写真を ChatGPT や Gemini で加工するための英語の指示文（プロンプト）を、スタイルと条件を選ぶだけで作れる Web ツール。写真はこのツールでは扱わず、開いた先の AI のサイトで添付する。
repo: https://github.com/n-yoshida-dev/photo-prompt-builder
site: https://n-yoshida-dev.github.io/photo-prompt-builder/
visibility: public
audience: anyone
status: active
period: 2026-09 〜
stack: [React, TypeScript, Vite, Vitest, GitHub Pages]
featured: false
vibeCoding: true
order: 23
systems: [ai-assisted-development]
highlights:
  - 見本の画像からスタイルを選び、加工の強さや色味を調整できる
  - 顔・服装・ポーズ・人数を変えない指示が、いつも自動で入る
  - ボタンを押すと指示文がコピーされ、ChatGPT か Gemini が開く
---

見本の画像を見てスタイルを選び、加工の強さ・色味・縦横比などを調整すると、英語のプロンプトができます。
顔・服装・ポーズ・人数を変えない指示は、いつも自動で入ります。
ボタンを押すとプロンプトがコピーされ、ChatGPT か Gemini が新しいタブで開きます。そこにプロンプトを貼り、写真を添付して使います。

作るのはプロンプト（文章）だけで、AI との API 連携はありません。写真を選ぶ欄も無く、写真を受け取ることも保存することもありません。
開かれた回数は Cookie を使わずに数えていますが、選んだスタイルやプロンプトは送りません。画面の下には、Amazon の商品へのリンク（Amazon アソシエイト）があります。
