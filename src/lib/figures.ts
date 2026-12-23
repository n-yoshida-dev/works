// 一覧ページ（/projects・/tools）で作品ごとに添える小さな線の図。何をする作品かを、文を読まずに見分けるためのもの。
// 表紙の目次の ■ と同じく、線と小さな四角だけで描く。どれも 96×64 の枠に描き、色は持たない（塗りは CSS の .fig）。
// 画面の写真を使わないのは、作品の画面に理解度や金額などが写り、更新のたびに古くなるため

/** 図の部品。line は線だけ、fill は塗り、dash は破線 */
export interface FigurePart {
  d: string;
  kind: 'line' | 'fill' | 'dash' | 'solid';
}

const line = (d: string): FigurePart => ({ d, kind: 'line' });
const fill = (d: string): FigurePart => ({ d, kind: 'fill' });
const dash = (d: string): FigurePart => ({ d, kind: 'dash' });

/** 線で描き、下の線を地の色で隠す */
const solid = (d: string): FigurePart => ({ d, kind: 'solid' });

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
  /** 仕組み：人が決め、機械が作って確かめる輪 */
  'ai-assisted-development': [
    line('M22 14a6 6 0 1 0 0 12a6 6 0 1 0 0-12z'),
    line('M10 46v-4a12 10 0 0 1 24 0v4z'),
    line('M42 24h12M50 20l4 4-4 4M54 40h-12M46 36l-4 4 4 4'),
    line(box(62, 14, 26, 32)),
    line('M69 30l4 4 8-9'),
  ],
  /** 仕組み：1 つの正本を、いくつもの AI が読む */
  'personal-ai-context': [
    line('M48 32L20 14M48 32L20 50M48 32L76 14M48 32L76 50'),
    fill(box(39, 23, 18, 18)),
    ...[
      [20, 14],
      [20, 50],
      [76, 14],
      [76, 50],
    ].map(([x, y]) => solid(`M${x} ${(y ?? 0) - 7}a7 7 0 1 0 0 14a7 7 0 1 0 0-14z`)),
  ],
  /** 仕組み：根拠の分だけ段を上がる */
  'learning-system': [
    line('M10 54h76'),
    fill(box(14, 42, 14, 12)),
    fill(box(32, 32, 14, 22)),
    fill(box(50, 22, 14, 32)),
    dash(box(68, 12, 14, 42)),
  ],
  /** 仕組み：毎週めぐって 1 冊を選ぶ */
  'reading-system': [
    line('M27 18a26 24 0 0 1 45 6M73 14l-1 10-10-1'),
    line('M69 46a26 24 0 0 1-45-6M23 50l1-10 10 1'),
    fill('M48 26c-3-3-7-3-11-3v17c4 0 8 0 11 3 3-3 7-3 11-3v-17c-4 0-8 0-11 3z'),
  ],
};

/** 仕組みの場面に並べる絵 1 つ。48×48 の枠に描く */
const DOC = [line(box(10, 6, 28, 36)), line('M16 15h16M16 23h16M16 31h9')];
const PERSON = [line('M24 6a8 8 0 1 0 0 16a8 8 0 1 0 0-16z'), line('M8 42v-3a16 12 0 0 1 32 0v3z')];
const CODE = [line(box(4, 8, 40, 32)), line('M4 16h40M16 23l-5 5 5 5M32 23l5 5-5 5M26 22l-4 12')];
const CHECK = [line('M24 6a18 18 0 1 0 0 36a18 18 0 1 0 0-36z'), line('M15 24l7 7 11-13')];
const CHAT = [line('M5 8h38v26H22l-9 8v-8H5z'), line('M13 17h22M13 25h14')];
const LENS = [line('M20 6a14 14 0 1 0 0 28a14 14 0 1 0 0-28z'), line('M30 30l12 12')];
const STAIRS = [fill('M6 42v-9h12v-9h12v-9h12v27z')];
const SHELF = [
  line('M4 42h40'),
  line(box(8, 14, 8, 28)),
  line(box(16, 8, 10, 34)),
  line(box(26, 18, 8, 24)),
  line(box(34, 12, 7, 30)),
];
const CALENDAR = [line(box(6, 9, 36, 33)), line('M6 19h36M15 5v8M33 5v8'), fill(box(27, 29, 8, 7))];
const BOOK = [fill('M24 14c-5-4-11-4-18-4v26c7 0 13 0 18 4 5-4 11-4 18-4v-26c-7 0-13 0-18 4z')];
const CHATS = [line('M4 5h22v15H14l-5 5v-5H4z'), line('M22 26h22v13h-5v5l-5-5H22z')];

/** 仕組みの slug → 左から右へ並べる絵 */
export const SCENES: Readonly<Record<string, readonly (readonly FigurePart[])[]>> = {
  'ai-assisted-development': [DOC, CODE, CHECK, PERSON],
  'personal-ai-context': [PERSON, DOC, CHATS],
  'learning-system': [DOC, LENS, STAIRS],
  'reading-system': [CHAT, SHELF, CALENDAR, BOOK],
};
