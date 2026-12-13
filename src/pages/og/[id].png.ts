import type { APIRoute } from 'astro';
import {
  categoryLabel,
  formatDate,
  getPublishedStories,
  readingTime,
  type Story,
} from '../../lib/stories';
import { ogFooter, renderOgImage } from '../../lib/og';

export async function getStaticPaths() {
  const stories = await getPublishedStories('en');

  return stories.map((story) => ({
    params: { id: story.id },
    props: { story },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { story } = props as { story: Story };
  const image = await renderOgImage({
    title: story.data.title,
    kicker: categoryLabel(story.data.category, 'en'),
    meta: `${formatDate(story.data.date, 'en')} · ${readingTime(story.body)} min read`,
    footer: ogFooter.en,
  });

  return new Response(new Uint8Array(image), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
