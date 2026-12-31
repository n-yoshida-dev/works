@AGENTS.md

<!-- 決まりの正本は AGENTS.md（どの会社の AI も読む）。この下は Claude Code だけの決まり。無ければ何も書かない -->

## Claude Code だけの決まり

- PR の作成からマージまでは `apps-workflow:pr-flow`、引き継ぎは `apps-workflow:handoff`、判断の記録は `/decide` を使う
- サイトがリポジトリの直下にあるので、apps-workflow の `check-edited.sh` は効かない。編集のあとの `npm run typecheck` と、コミットの前の検査は自分で回す
- 新しい画面を作る・大きく作り替えるときは、先に `frontend-design` を呼ぶ。画面を変えた PR は `apps-workflow:look` の「B 毎回の点検」を通す
- 見せ方や仕組みの方向が 2 つ以上あり、好みか設計判断が要るときは、`apps-workflow:compete`（複数の AI に案を作らせて比べる）を 1 行で提案し、OK をもらってから始める
- 危なさが「高」の PR・ユーザーが「レビューして」と言ったときは、スキル `ask-other-ai` の「アプリのレビュー」のとおりに、ほかの会社の AI にもレビューさせる
- Codex は `apps-workflow` の `codex-run.sh` を通して呼び、`codex exec` を直接組み立てない
- ファイルの変更は Edit / Write で行う（シェルでの書き換えは auto モードの審査に止められることがある）
