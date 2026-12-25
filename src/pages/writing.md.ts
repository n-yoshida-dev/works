// /writing.md — Writing の Markdown 版
import type { APIRoute } from 'astro';
import { getListedArticles, articlesToMarkdown, markdownResponse } from '../lib/content';

export const GET: APIRoute = async () =>
  markdownResponse(articlesToMarkdown(await getListedArticles()));
