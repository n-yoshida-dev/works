import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const { redirects } = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const byHost = redirects.filter((r) => r.has?.some((h) => h.type === 'host'));

describe('前の URL からの転送（vercel.json）', () => {
  it('前のホストだけを、同じパスの新しい URL へ恒久に送る', () => {
    expect(byHost).toHaveLength(1);
    const [rule] = byHost;
    // 「/:path*」はトップ（/）に当たらず、トップだけ転送されなかったので「/(.*)」で書く
    expect(rule.source).toBe('/(.*)');
    expect(rule.destination).toBe('https://n-yoshida.dev/$1');
    expect(rule.permanent).toBe(true);
  });

  it('新しい URL とプレビューの URL は転送しない（転送の繰り返しを防ぐ）', () => {
    const host = new RegExp(`^${byHost[0].has[0].value}$`);
    expect(host.test('n-yoshida-works.vercel.app')).toBe(true);
    expect(host.test('n-yoshida.dev')).toBe(false);
    expect(host.test('works-git-main-n-yoshida-dev1.vercel.app')).toBe(false);
  });
});
