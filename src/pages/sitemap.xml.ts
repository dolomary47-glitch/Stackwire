import type { APIRoute } from 'astro';
import { categorySlug } from '../lib/categories';
import {
  getCategoryCounts,
  getPublishedStories,
  storyPath,
} from '../lib/stories';
import { localizePath } from '../i18n/utils';
import type { Locale } from '../i18n/config';

const escapeXml = (value: string) =>
  value.replace(/[<>&'"]/g, (character) => {
    switch (character) {
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '&':
        return '&amp;';
      case "'":
        return '&apos;';
      default:
        return '&quot;';
    }
  });

interface Entry {
  path: string;
  lastmod?: string;
  alternates: Record<Locale, string>;
}

export const GET: APIRoute = async ({ site, url }) => {
  const origin = site ?? new URL(url.origin);
  const stories = await getPublishedStories();
  const topics = getCategoryCounts(stories);
  const latest = stories[0]?.data.date.toISOString();

  const entries: Entry[] = [];
  const add = (path: string, lastmod?: string) => {
    const alternates = {
      en: localizePath(path, 'en'),
      fr: localizePath(path, 'fr'),
    };

    for (const locale of ['en', 'fr'] as const) {
      entries.push({
        path: alternates[locale],
        lastmod,
        alternates,
      });
    }
  };

  add('/', latest);
  add('/topics', latest);
  add('/about');

  for (const { name } of topics) {
    add(`/topics/${categorySlug(name)}`, latest);
  }

  for (const story of stories) {
    add(storyPath(story.id, 'en'), story.data.date.toISOString());
  }

  const urls = entries
    .map((entry) => {
      const loc = new URL(entry.path, origin).href;
      const alternates = (['en', 'fr'] as const)
        .map(
          (locale) =>
            `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(
              new URL(entry.alternates[locale], origin).href,
            )}"/>`,
        )
        .join('\n');

      return [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        entry.lastmod
          ? `    <lastmod>${entry.lastmod}</lastmod>`
          : null,
        alternates,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '  xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    urls,
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
