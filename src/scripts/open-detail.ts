// 詳細ページの「詳しく読む」（FoldedBody.astro）を開いたときに、開いた中身が見える所まで動かす（ブラウザで動く。SPEC.md §4）。
// 押した所が画面の下のほうだと、中身が画面の外に開いて「反応がない」ように見えるため。
// JavaScript が動かなくても、<details> の開閉と、見出しへのリンク（対応するブラウザでは自動で開く）はそのまま使える。

const body = document.querySelector<HTMLDetailsElement>('details.more[data-body]');
const summary = body?.querySelector('summary');

/** 行き先が畳んだ本文の中の見出しなら、本文を開いてからそこへ動かす */
function showHeading(hash: string): boolean {
  const target = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!body || !target || !body.contains(target)) return false;
  body.open = true;
  target.scrollIntoView();
  return true;
}

if (body && summary) {
  // 「詳しく読む」を押して開いたときだけ動かす。閉じるときは動かさない
  summary.addEventListener('click', () => {
    if (!body.open) requestAnimationFrame(() => summary.scrollIntoView());
  });
  for (const link of document.querySelectorAll<HTMLAnchorElement>('.more-contents a'))
    link.addEventListener('click', () => showHeading(link.hash));
  // 見出しの URL で直接開いたとき
  if (location.hash) showHeading(location.hash);
}
