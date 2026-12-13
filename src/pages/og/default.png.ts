import type { APIRoute } from 'astro';
import { renderOgImage } from '../../lib/og';

export const GET: APIRoute = async () => {
  const image = await renderOgImage({
    title: 'Dev news, wired.',
    kicker: 'Stackwire',
    meta: 'What happened · Why it matters · What to watch',
  });

  return new Response(new Uint8Array(image), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
