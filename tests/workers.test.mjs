import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

describe('Cloudflare Workers の転送（public/_redirects）', () => {
  it('vercel.json にある、ページごとの転送と同じ中身を持つ', () => {
    const vercel = JSON.parse(read('vercel.json'))
      .redirects.filter((r) => !r.has)
      .map((r) => `${r.source} ${r.destination} ${r.permanent ? 308 : 307}`);
    const workers = read('public/_redirects')
      .split('\n')
      .filter((line) => line && !line.startsWith('#'));
    expect(workers).toEqual(vercel);
  });
});
