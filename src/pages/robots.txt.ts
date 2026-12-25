// robots.txt。サイトマップの絶対 URL を公開 URL から組み立てるため、public/ の固定ファイルでなくここで作る。
import type { APIRoute } from 'astro';
import { robotsTxt } from '../lib/seo';

export const GET: APIRoute = ({ site }) =>
  new Response(robotsTxt(site ?? new URL('http://localhost:4321')), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
