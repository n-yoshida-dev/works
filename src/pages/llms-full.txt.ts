// /llms-full.txt — 主要ページの Markdown を 1 ファイルに連結したもの。AI が 1 回で全体を読める。
import type { APIRoute } from 'astro';
import { SITE } from '../site';
import {
  getFeaturedProjects,
  getOtherProjects,
  getTools,
  getStudyProjects,
  getSystemItems,
  getPage,
  getArticles,
  listedArticles,
  projectToMarkdown,
  systemToMarkdown,
  pageToMarkdown,
  articlesToMarkdown,
} from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const parts: string[] = [`# ${SITE.name} — full text`, '', `> ${SITE.description}`, ''];

  parts.push('---', '', pageToMarkdown(await getPage('profile')));
  const articles = await getArticles();
  const entries = [
    ...(await getFeaturedProjects()),
    ...(await getStudyProjects()),
    ...(await getOtherProjects()),
    ...(await getTools()),
  ];
  for (const p of entries) {
    parts.push('---', '', projectToMarkdown(p, site, articles));
  }
  for (const x of await getSystemItems()) {
    parts.push(
      '---',
      '',
      x.type === 'project' ? projectToMarkdown(x.entry, site, articles) : systemToMarkdown(x.entry),
    );
  }
  parts.push('---', '', articlesToMarkdown(listedArticles(articles)));

  return new Response(parts.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
