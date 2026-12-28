---
title: OrgFlow
short: 学習用の申請・承認 API
summary: 会社の申請・承認を扱う API（Java / Spring Boot）。複数の会社で共有してもデータが混ざらない仕組みと、権限・承認の流れを、AI に相談しながら自力で設計・実装している。
repo: https://github.com/n-yoshida-dev/orgflow
visibility: public
audience: study
status: paused
period: 2026-03 〜
stack: [Java 21, Spring Boot, Spring Security, Spring Data JPA, PostgreSQL, Flyway, OpenAPI, Testcontainers, Docker Compose, GitHub Actions, React]
featured: true
order: 1
systems: [ai-assisted-development, learning-system]
screen:
  src: /screens/orgflow.webp
  alt: 自分の部門への申請は下書きになり、所属していない部門への申請は 422 で断られる、API のやり取り 2 組
  note: API の見本。値は架空
highlights:
  - 設計判断の記録（ADR）を 40 本公開
  - ログインから申請の下書きまで動く。その先は一時停止中
  - 判断：会社ごとのデータの境界は、DB の制約で守る
evidence:
  - label: 判断
    text: tenant_id で会社ごとに分ける
    url: https://github.com/n-yoshida-dev/orgflow/blob/bd079621c6ece45f70e53d56cea1b9615341ad97/docs/adr/ADR-015-shared-db%E5%89%8D%E6%8F%90%E3%81%A7tenant_id%E3%81%AB%E3%82%88%E3%82%8A%E5%88%86%E9%9B%A2%E3%81%99%E3%82%8B.md
  - label: コード
    text: 他社の部門への申請は DB が拒む
    url: https://github.com/n-yoshida-dev/orgflow/blob/bd079621c6ece45f70e53d56cea1b9615341ad97/api/src/main/resources/db/migration/V6__create_requests_and_audit_logs.sql#L35-L36
  - label: テスト
    text: 所属外の部門への申請を断る
    url: https://github.com/n-yoshida-dev/orgflow/blob/bd079621c6ece45f70e53d56cea1b9615341ad97/api/src/test/java/com/yoshida/orgflow/service/RequestServiceTest.java#L87-L106
---

## 何を作っているか

社内の「申請して、承認されて、記録が残る」業務を扱う API です。
単なる CRUD ではなく、業務アプリで避けて通れない次の要素を最初から題材に含めています。

- **マルチテナント**：複数の会社（tenant）が 1 つの DB を共有しながら、データが混ざらない
- **権限**：tenant 全体の管理権限と、部門（internal organization）単位の業務権限を分ける
- **申請の状態遷移**：下書き → 申請 → 承認 / 差し戻し / 却下 を明示的な状態モデルで表現
- **承認ルートの固定**：申請時点で評価した承認ルートを申請に紐づけて保存し、後からルール設定が変わっても既存の申請に影響しない
- **監査ログ**：誰が・いつ・何をしたかを、業務処理と同じトランザクションで記録

## 現在の実装範囲（2026-10-18 時点。そのあと一時停止中）

**できていること**

- ログイン（DB の users と BCrypt で照合）→ JWT 発行
- JWT の検証（Spring Security の OAuth2 Resource Server、署名・issuer・期限）と保護 API
- tenant の選択（所属確認 → `current_tenant_id` claim 入りの JWT 再発行）
- 所属 tenant 一覧、申請の下書き作成 API
- 例外ハンドラによる HTTP ステータスの一元管理、ログ出力
- 単体テスト（Mockito）、DB を伴うテスト（Testcontainers）、CI
- ログイン → tenant 選択 → 下書き作成の最小の画面 3 つ（`web/`）

**まだのもの**

- 申請の submit / 承認 / 差し戻しの状態遷移（submit の実装前の判断は ADR-037〜040）
- アプリ層での権限チェック（スキーマと設計は済み）
- 最小の画面より先のフロントエンド
- デプロイ（AWS を想定）

正確な現状は [リポジトリ](https://github.com/n-yoshida-dev/orgflow) の README と `docs/` を見てください。

## 設計で判断したこと

設計判断は ADR（Architecture Decision Record。「何を・なぜ決めたか」を 1 ファイル 1 決定で残す文書）として 40 本公開しています。
一部を挙げます。

- **tenant と internal organization を分ける**：契約主体（データ分離の境界）と部門（申請の帰属先）は責務が違う
- **shared DB で `tenant_id` により分離し、複合外部キーで境界を強制する**：DB 分割より運用が軽く、境界の漏れは DB 制約で防ぐ
- **role は user ではなく「所属」に付与する**：同じ人でも tenant や部門ごとに権限が違うため
- **「ログイン済み」と「tenant 選択済み」を別の状態にする**：JWT の claim で表現し、claim 不正は 401、未選択は 403、所属なしは 404 に分ける
- **HTTP ステータスは「クライアントが次に何をすべきか」で選ぶ**：直して再送なら 422、権限を得てからなら 403、存在を明かさないなら 404
- **OpenAPI を先に書く**：業務操作カタログ → API 群 → path 候補 → YAML の順で整理し、実装は契約に合わせる
- **状態列は enum 型ではなく text + CHECK 制約**：状態を増やすときのマイグレーションを軽くする
- **main への変更は PR と squash マージのみ**：ブランチ保護を設定し、CI を必須チェックにする

## 進め方

- 題材選定 → 設計概要 → 業務ルール → 概念 / 論理 / 物理 ER 図 → OpenAPI → 実装、の順に進めた
- 最初の 4 か月は ChatGPT を「継続メンター」として相談しながら自分で実装し、2026-07 からは Claude Code を併用
- 実装の過程を Qiita に連載（[Writing](/writing)）。認証・JWT・マルチテナントの記事はこのプロジェクトが題材

## 学んだこと

- ER 図から書き始めると詰まる。先に「概念が何を表すか」を文章で固定する必要があった
- 例外と HTTP ステータスの対応は、実装より「誰が次に何をするか」で決めると迷わない
- Flyway は起動のたびに走る。seed を本体から分離しないと本番にも seed が入る問題を自分で見つけて直した（`locations` で環境ごとに切り替え）
