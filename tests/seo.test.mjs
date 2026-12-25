// 検索エンジン向けの情報（src/lib/seo.ts）の組み立てを確かめる
import { describe, it, expect } from 'vitest';
import {
  breadcrumbJsonLd,
  jsonLdText,
  pageTitle,
  robotsTxt,
  websiteJsonLd,
} from '../src/lib/seo.ts';

const site = new URL('https://example.com');

describe('ページの題名', () => {
  it('一言があれば名前の後ろに添え、無ければ名前だけにする', () => {
    expect(pageTitle('works', 'OrgFlow', '申請・承認の業務 API')).toBe(
      'OrgFlow：申請・承認の業務 API — works',
    );
    expect(pageTitle('works', 'Ask AI')).toBe('Ask AI — works');
  });
});

describe('構造化データ', () => {
  it('サイトの名前と、予備の名前（ドメイン）を持つ', () => {
    expect(websiteJsonLd(site, 'works', '説明')).toMatchObject({
      '@type': 'WebSite',
      name: 'works',
      alternateName: 'example.com',
      url: 'https://example.com/',
    });
  });

  it('パンくずは 1 から番号を付け、絶対 URL にする', () => {
    const data = breadcrumbJsonLd(site, [
      { name: 'Projects', path: '/projects' },
      { name: 'OrgFlow', path: '/projects/orgflow' },
    ]);
    expect(data.itemListElement.map((x) => [x.position, x.name, x.item])).toEqual([
      [1, 'Projects', 'https://example.com/projects'],
      [2, 'OrgFlow', 'https://example.com/projects/orgflow'],
    ]);
  });

  it('文の中の </script> で script が閉じず、読み戻すと元に戻る', () => {
    const text = jsonLdText({ name: '</script>' });
    expect(text).not.toContain('<');
    expect(JSON.parse(text)).toEqual({ name: '</script>' });
  });
});

describe('robots.txt', () => {
  it('全部のページを許可し、サイトマップを絶対 URL で示す', () => {
    const text = robotsTxt(site);
    expect(text).toContain('User-agent: *\nAllow: /\n');
    expect(text).toContain('Sitemap: https://example.com/sitemap-index.xml');
  });
});
