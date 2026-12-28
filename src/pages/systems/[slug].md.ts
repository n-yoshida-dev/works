// /systems/<slug>.md — Systems 詳細の Markdown 版。HTML 版と同じ条件でだけ作る
import type { APIRoute, GetStaticPaths } from 'astro';
import {
  getArticles,
  getSystemItems,
  hasDetail,
  markdownResponse,
  projectToMarkdown,
  systemToMarkdown,
  type SystemItem,
} from '../../lib/content';

export const getStaticPaths: GetStaticPaths = async () => {
  const items = await getSystemItems();
  return items
    .filter((x) => x.type === 'system' || hasDetail(x.entry))
    .map((item) => ({ params: { slug: item.entry.id }, props: { item } }));
};

export const GET: APIRoute<{ item: SystemItem }> = async ({ props: { item }, site }) =>
  markdownResponse(
    item.type === 'project'
      ? projectToMarkdown(item.entry, site, await getArticles())
      : systemToMarkdown(item.entry),
  );
