---
title: bike-look-3d
short: 自転車のカゴを 3D で見比べる
summary: 自転車に実在のカゴやバッグを付け替えて、付けた姿を 3D で見比べる Web アプリ。車体もカゴも同じ実寸の縮尺で作り、好きな角度から大きさのつり合いを確かめられる。
repo: https://github.com/n-yoshida-dev/bike-look-3d
site: https://bike-look-3d.yoshida-apps.workers.dev/
visibility: private
audience: anyone
status: active
period: 2026-12 〜
stack: [React, TypeScript, Three.js, React Three Fiber, Blender, Python, Vite, Cloudflare Workers]
featured: true
vibeCoding: true
screen:
  src: /screens/bike-look-3d.webp
  alt: 荷台にカゴを付けた自転車の 3D と、カゴ・乗る人の身長を選ぶ欄を並べた画面
  note: 実際の画面。3D の形は寸法の表から自作した物
order: 4.5
systems: [ai-assisted-development]
highlights:
  - 商品の写真では分からない、車体とカゴの大きさの比を見せる
  - 判断：寸法に「公式・実測・推定」の別を付け、推定を隠さない
  - 判断：見た目の確認に絞り、実際に付くかは保証しない
---

自転車のカゴを買う前に、付けた姿を確かめるための画面です。商品ページの写真は車体とカゴが別々で、大きさの比が分かりません。
そこで、車体・荷台・カゴを同じ実寸の縮尺の 3D で作り、付け替えて見比べられるようにしました。

## できること

- 3D を回す・拡大する。カゴを替えても、見ている向きは変わりません
- カゴを付ける所（後ろか前）と、前後の位置を変える
- 自転車の色を替える
- 身長を選んで人を乗せ、体とのつり合いを見る

ログインは要らず、スマホの指の操作でも動きます。

## 判断したこと

- **寸法の出どころを画面に出しています。** 公式の値が無い所は推定で作り、推定だと分かるようにしました
- **見た目の確認だけに絞りました。** 実際に付くか・何 kg まで載せられるか・体に合うかは、この画面では分かりません
- メーカーの写真や、配布されている 3D のデータは画面に使っていません。公式の寸法と、写真などから測った推定の値を表にまとめ、そこからスクリプトで形を作っています。表を直せば、同じ手順で作り直せます
