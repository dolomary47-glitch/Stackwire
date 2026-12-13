import type { APIRoute } from 'astro';
import {
  categoryLabel,
  getStoryPairs,
  storyPath,
} from '../lib/stories';

export const GET: APIRoute = async () => {
  const pairs = await getStoryPairs();

  const items = pairs.map(({ en, fr }) => ({
    id: en.id,
    date: en.data.date.toISOString(),
    author: en.data.author,
    category: {
      en: categoryLabel(en.data.category, 'en'),
      fr: categoryLabel(fr.data.category, 'fr'),
    },
    en: {
      title: en.data.title,
      summary: en.data.summary,
      tags: en.data.tags,
      href: storyPath(en.id, 'en'),
    },
    fr: {
      title: fr.data.title,
      summary: fr.data.summary,
      tags: fr.data.tags,
      href: storyPath(fr.id, 'fr'),
    },
  }));

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
