import type { APIRoute } from 'astro';
import { ogFooter, renderOgImage } from '../../../lib/og';

export const GET: APIRoute = async () => {
  const image = await renderOgImage({
    title: "L'actu dev, câblée.",
    kicker: 'Stackwire',
    meta: "Ce qui s'est passé · Pourquoi ça compte · Quoi surveiller",
    footer: ogFooter.fr,
  });

  return new Response(new Uint8Array(image), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
