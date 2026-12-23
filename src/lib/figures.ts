// 一覧ページ（/projects・/tools）で作品ごとに添える小さな線の図。何をする作品かを、文を読まずに見分けるためのもの。
// 表紙の目次の ■ と同じく、線と小さな四角だけで描く。どれも 96×64 の枠に描き、色は持たない（塗りは CSS の .fig）。
// 画面の写真を使わないのは、作品の画面に理解度や金額などが写り、更新のたびに古くなるため

/** 図の部品。line は線だけ、fill は塗り、dash は破線 */
export interface FigurePart {
  d: string;
  kind: 'line' | 'fill' | 'dash';
}

const line = (d: string): FigurePart => ({ d, kind: 'line' });
const fill = (d: string): FigurePart => ({ d, kind: 'fill' });
const dash = (d: string): FigurePart => ({ d, kind: 'dash' });

/** 四角の path */
const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`;

/** 作品の slug → 図。無い作品は図を出さない */
export const FIGURES: Readonly<Record<string, readonly FigurePart[]>> = {
  /** 申請書が承認へ進む */
  orgflow: [
    line(box(8, 14, 28, 36)),
    line('M14 24h16M14 32h16M14 40h9'),
    line('M42 32h14M51 27l5 5-5 5'),
    line('M76 18a14 14 0 1 0 0 28a14 14 0 1 0 0-28z'),
    line('M69 32l5 5 9-10'),
  ],
  /** 分野 × 項目のマス目 */
  'skill-matrix': [
    ...[0, 1, 2, 3].flatMap((y) =>
      [0, 1, 2, 3, 4, 5].map((x) =>
        ([4, 3, 5, 2][y] ?? 0) > x
          ? fill(box(14 + x * 12, 9 + y * 12, 8, 8))
          : line(box(14 + x * 12, 9 + y * 12, 8, 8)),
      ),
    ),
  ],
  /** 本棚から 1 冊を出す */
  'reading-log': [
    line('M10 54h76'),
    line(box(16, 22, 9, 32)),
    line(box(25, 18, 11, 36)),
    fill(box(40, 8, 11, 36)),
    line(box(55, 24, 9, 30)),
    line(box(64, 20, 12, 34)),
  ],
  /** 年ごとに要る額の段と、今の見込みの線 */
  'required-income': [line('M10 54h76'), line('M10 40h18v-12h16v-14h16v10h26'), dash('M10 34h76')],
  /** 人（丸）と AI（四角）の分担 */
  'ai-use-cases': [
    line('M26 20a12 12 0 1 0 0 24a12 12 0 1 0 0-24z'),
    dash('M48 10v44'),
    fill(box(58, 20, 24, 24)),
  ],
  /** 写真から文へ */
  'photo-prompt-builder': [
    line(box(8, 16, 34, 32)),
    line('M8 42l10-11 8 8 6-5 10 9'),
    line('M31 22a3 3 0 1 0 0 6a3 3 0 1 0 0-6z'),
    line('M54 20h34M54 28h26M54 36h34M54 44h18'),
  ],
  /** 片付いていく一覧 */
  ops: [
    fill(box(16, 12, 9, 9)),
    fill(box(16, 28, 9, 9)),
    line(box(16, 44, 9, 9)),
    line('M34 16.5h46M34 32.5h34M34 48.5h42'),
  ],
  /** 器とチェック */
  'babyfood-check': [
    line('M18 32h60a30 22 0 0 1-60 0z'),
    line('M38 54h20'),
    line('M40 17l6 6 11-13'),
  ],
  /** 区画の 1 つに印 */
  'home-site-finder': [
    line(box(12, 10, 72, 44)),
    line('M36 10v44M60 10v44M12 32h72'),
    fill(box(36, 10, 24, 22)),
  ],
  /** 箱から外へ出す */
  'claude-code-toolkit': [line('M22 28h-6v26h64v-26h-6'), line('M48 42v-32M38 20l10-10 10 10')],
  /** 1 つを複数のアプリが使う */
  'claude-plugins': [
    fill(box(12, 24, 16, 16)),
    line('M28 32h32M44 14v36M44 14h16M44 50h16'),
    line(box(60, 7, 14, 14)),
    line(box(60, 25, 14, 14)),
    line(box(60, 43, 14, 14)),
  ],
  /** 型から同じ形を起こす */
  'app-template': [
    dash(box(14, 14, 28, 36)),
    line(box(54, 14, 28, 36)),
    line('M60 24h16M60 32h16M60 40h9'),
  ],
};
