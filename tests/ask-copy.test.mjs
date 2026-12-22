// Gemini のボタンのコピー（src/scripts/ask-copy.ts）を確かめる。
// ブラウザの部品（document・navigator・fetch）は、使う分だけの代わりを置く
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const LABEL = 'Gemini（コピーして貼り付け）';

/** ask-copy.ts を読み込み直し、押せるリンクと知らせを返す */
async function setup({ clipboard, fetch }) {
  const handlers = {};
  const link = {
    textContent: LABEL,
    dataset: { askCopy: 'プロンプト', askSource: '/llms-full.txt' },
    closest: () => null,
    addEventListener: (type, handler) => (handlers[type] = handler),
  };
  const notice = {
    open: false,
    showPopover() {
      this.open = true;
    },
    hidePopover() {
      this.open = false;
    },
  };
  vi.stubGlobal('document', {
    querySelectorAll: () => [link],
    getElementById: (id) => (id === 'ask-copy-notice' ? notice : null),
  });
  vi.stubGlobal('navigator', { clipboard });
  vi.stubGlobal('ClipboardItem', undefined);
  vi.stubGlobal('fetch', fetch ?? (async () => new Response('サイトの全文')));
  vi.resetModules();
  await import('../src/scripts/ask-copy.ts');
  // 先読みが終わるのを待つ
  await new Promise((resolve) => setTimeout(resolve));
  const click = async () => {
    handlers.click();
    await new Promise((resolve) => setTimeout(resolve));
  };
  return { link, notice, click };
}

describe('Gemini のボタンのコピー', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('写せたら、プロンプトと全文をつないで写し、知らせは出さない', async () => {
    const writeText = vi.fn(async () => {});
    const { link, notice, click } = await setup({ clipboard: { writeText } });
    await click();
    expect(writeText).toHaveBeenCalledWith('プロンプト\n\n---\n\nサイトの全文');
    expect(link.textContent).toBe('コピーしました。Gemini に貼り付けてください');
    expect(notice.open).toBe(false);
  });

  it('クリップボードが無い環境では、知らせを出し、リンクの文字は変えない', async () => {
    const { link, notice, click } = await setup({ clipboard: undefined });
    await click();
    expect(notice.open).toBe(true);
    expect(link.textContent).toBe(LABEL);
  });

  it('ブラウザに拒まれたときも、知らせを出す', async () => {
    const writeText = vi.fn(async () => {
      throw new Error('NotAllowedError');
    });
    const { notice, click } = await setup({ clipboard: { writeText } });
    await click();
    expect(notice.open).toBe(true);
  });

  it('全文を読み込めないときも、知らせを出す', async () => {
    const writeText = vi.fn(async () => {});
    const fetch = async () => new Response('', { status: 500 });
    const { notice, click } = await setup({ clipboard: { writeText }, fetch });
    await click();
    expect(writeText).not.toHaveBeenCalled();
    expect(notice.open).toBe(true);
  });

  it('押し直して写せたら、前の知らせを消す', async () => {
    const writeText = vi.fn().mockRejectedValueOnce(new Error('拒否')).mockResolvedValue(undefined);
    const { notice, click } = await setup({ clipboard: { writeText } });
    await click();
    expect(notice.open).toBe(true);
    await click();
    expect(notice.open).toBe(false);
  });
});
