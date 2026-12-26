---
title: home-site-finder
short: 家を建てる場所を町丁目で比較
summary: 戸建てを建てる場所を、駅ではなく町丁目の単位で比べるためのアプリ。公開データを集計し、避けたい条件に当たる場所を外したうえで、重み付きの点数を地図に塗り分ける。
repo: https://github.com/n-yoshida-dev/home-site-finder
visibility: private
audience: self
status: paused
period: 2026-08
stack: [Go, PostGIS, GeoJSON, React, MapLibre]
featured: false
vibeCoding: true
order: 82
systems: [ai-assisted-development]
highlights:
  - 予算や条件はブラウザの中だけで使い、サーバーへ送らない
  - 地図のデータは前もって集計しておき、画面は静的サイトとして動く
---

Go のデータパイプライン（PostGIS で集計）→ 静的 GeoJSON → React + MapLibre の静的サイト、という構成です。
個人の条件（予算・NG・重み）はブラウザ内だけで適用し、サーバーへ送りません。
