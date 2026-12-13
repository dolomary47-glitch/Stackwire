import type { APIRoute } from 'astro';
import { renderFeed } from '../../lib/feed';

export const GET: APIRoute = async ({ site, url }) => {
  const origin = site ?? new URL(url.origin);
  const xml = await renderFeed({ origin, locale: 'fr' });

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
