import type { APIRoute } from 'astro';
import {
  categoryLabel,
  formatDate,
  getPublishedStories,
  readingTime,
  type Story,
} from '../../../lib/stories';
import { ogFooter, renderOgImage } from '../../../lib/og';
import { useTranslations } from '../../../i18n/utils';

export async function getStaticPaths() {
  const stories = await getPublishedStories('fr');

  return stories.map((story) => ({
    params: { id: story.id },
    props: { story },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { story } = props as { story: Story };
  const t = useTranslations('fr');
  const image = await renderOgImage({
    title: story.data.title,
    kicker: categoryLabel(story.data.category, 'fr'),
    meta: `${formatDate(story.data.date, 'fr')} · ${t('story.readingTime', {
      minutes: readingTime(story.body),
    })}`,
    footer: ogFooter.fr,
  });

  return new Response(new Uint8Array(image), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
