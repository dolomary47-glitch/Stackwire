import type { Locale } from '../i18n/config';
import { localizePath } from '../i18n/utils';
import {
  categoryLabel,
  getPublishedStories,
  readingTime,
  sourceHost,
  storyPath,
} from './stories';

const feedDescriptions: Record<Locale, string> = {
  en: 'Dev news, wired. Short, curated dispatches from the software world.',
  fr: "L'actu dev, câblée. Des brèves courtes et choisies sur le monde du développement.",
};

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

export async function renderFeed({
  origin,
  locale,
}: {
  origin: URL;
  locale: Locale;
}): Promise<string> {
  const stories = await getPublishedStories(locale);
  const latest = stories[0]?.data.date ?? new Date();

  const items = stories
    .map((story) => {
      const link = new URL(storyPath(story.id, locale), origin).href;
      return [
        '    <item>',
        `      <title>${escapeXml(story.data.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${story.data.date.toUTCString()}</pubDate>`,
        `      <description>${escapeXml(story.data.summary)}</description>`,
        `      <category>${escapeXml(categoryLabel(story.data.category, locale))}</category>`,
        `      <dc:creator>${escapeXml(story.data.author)}</dc:creator>`,
        `      <stackwire:readingTime>${readingTime(story.body)} min</stackwire:readingTime>`,
        `      <stackwire:source>${escapeXml(sourceHost(story.data.sources[0]))}</stackwire:source>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0"',
    '  xmlns:dc="http://purl.org/dc/elements/1.1/"',
    '  xmlns:atom="http://www.w3.org/2005/Atom"',
    '  xmlns:stackwire="https://stackwire.dev/ns">',
    '  <channel>',
    '    <title>Stackwire</title>',
    `    <link>${escapeXml(new URL(localizePath('/', locale), origin).href)}</link>`,
    `    <description>${escapeXml(feedDescriptions[locale])}</description>`,
    `    <language>${locale}</language>`,
    `    <lastBuildDate>${latest.toUTCString()}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(new URL(localizePath('/rss.xml', locale), origin).href)}" rel="self" type="application/rss+xml"/>`,
    items,
    '  </channel>',
    '</rss>',
  ].join('\n');

  return xml;
}
