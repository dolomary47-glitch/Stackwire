import {
  getCollection,
  render,
  type CollectionEntry,
} from 'astro:content';
import { ui, type UIStrings } from '../i18n/ui';
import type { Locale } from '../i18n/config';
import { localizePath } from '../i18n/utils';
import {
  categories,
  categorySlug,
  type Category,
} from './categories';

export type Story = CollectionEntry<'news'> | CollectionEntry<'newsFr'>;

const sectionHeadings: Record<
  Locale,
  { happened: string; watch: string }
> = {
  en: { happened: 'What happened', watch: 'What to watch' },
  fr: { happened: "Ce qui s'est passé", watch: 'Quoi surveiller' },
};

function assertStoryPairs(en: Story[], fr: Story[]): void {
  const enById = new Map(en.map((story) => [story.id, story]));
  const frById = new Map(fr.map((story) => [story.id, story]));

  for (const id of enById.keys()) {
    if (!frById.has(id)) {
      throw new Error(`Missing French translation for story "${id}".`);
    }
  }

  for (const id of frById.keys()) {
    if (!enById.has(id)) {
      throw new Error(`Missing English story for French translation "${id}".`);
    }
  }

  for (const [id, story] of enById) {
    const translation = frById.get(id)!;

    if (
      story.data.date.getTime() !== translation.data.date.getTime() ||
      story.data.updated?.getTime() !== translation.data.updated?.getTime()
    ) {
      throw new Error(`Story "${id}" has a different date in French.`);
    }

    if (story.data.category !== translation.data.category) {
      throw new Error(`Story "${id}" has a different category in French.`);
    }

    if (story.data.author !== translation.data.author) {
      throw new Error(`Story "${id}" has a different author in French.`);
    }

    if (
      JSON.stringify(story.data.sources) !==
      JSON.stringify(translation.data.sources)
    ) {
      throw new Error(`Story "${id}" has different sources in French.`);
    }

    if (story.data.draft !== translation.data.draft) {
      throw new Error(`Story "${id}" has a different draft state in French.`);
    }

    if (
      story.data.image !== translation.data.image ||
      story.data.imageAlt !== translation.data.imageAlt
    ) {
      throw new Error(`Story "${id}" has different image metadata in French.`);
    }
  }
}

/**
 * Published, non-future stories for one locale, newest first.
 * Mirrors UC-10: drafts and scheduled stories stay hidden.
 * Throws when the two collections drift apart.
 */
export async function getPublishedStories(
  locale: Locale = 'en',
): Promise<Story[]> {
  const now = Date.now();
  const isPublished = (story: Story) =>
    !story.data.draft && story.data.date.getTime() <= now;

  const [en, fr] = await Promise.all([
    getCollection('news', isPublished),
    getCollection('newsFr', isPublished),
  ]);

  assertStoryPairs(en, fr);

  const stories: Story[] = locale === 'fr' ? fr : en;

  return stories.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export async function getStoryPairs(): Promise<
  { en: Story; fr: Story }[]
> {
  const en = await getPublishedStories('en');
  const fr = await getPublishedStories('fr');
  const frById = new Map(fr.map((story) => [story.id, story]));

  return en.map((story) => {
    const translation = frById.get(story.id);

    if (!translation) {
      throw new Error(`Missing French translation for story "${story.id}".`);
    }

    return { en: story, fr: translation };
  });
}

export function renderStory(story: Story) {
  return story.collection === 'newsFr' ? render(story) : render(story);
}

/**
 * Rough reading time from the Markdown body, at 200 words per minute.
 */
export function readingTime(body?: string): number {
  if (!body) return 1;

  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ');
  const words = text.trim().split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 200));
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function categoryLabel(category: string, locale: Locale): string {
  const key = `category.${category}` as keyof UIStrings;
  return ui[locale][key] ?? category;
}

export function storyPath(id: string, locale: Locale): string {
  return localizePath(`/news/${id}`, locale);
}

export function topicPath(category: Category, locale: Locale): string {
  return localizePath(`/topics/${categorySlug(category)}`, locale);
}

export function sourceHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/**
 * Turn one Markdown section into a plain-text teaser. The full body still
 * renders on the story page; the homepage only needs the first breath.
 */
export function storySection(
  body: string | undefined,
  heading: string,
  maxLength = 240,
): string {
  if (!body) return '';

  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = body.match(
    new RegExp(`^##\\s+${escaped}[^\\n]*\\n+([\\s\\S]*?)(?=^##\\s|$)`, 'im'),
  );
  const section = match?.[1] ?? '';

  const text = section
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/^[-*]\s+/gm, '')
    .replace(/[*_`>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length <= maxLength) return text;

  const cut = text.slice(0, maxLength);
  const lastSentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '));
  return lastSentence > 90
    ? cut.slice(0, lastSentence + 1)
    : `${cut.trim()}…`;
}

/**
 * Excerpt source order: why > excerpt > description > first 160 chars of body
 */
export function excerptOrFirst(story: Story): string {
  const data = story.data;
  // Priority: why > excerpt > description > first 160 chars of body
  if (data.whyItMatters && data.whyItMatters.trim()) {
    return data.whyItMatters.trim();
  }
  if (data.excerpt && data.excerpt.trim()) {
    return data.excerpt.trim();
  }
  if (data.summary && data.summary.trim()) {
    return data.summary.trim();
  }
  if (story.body && story.body.trim()) {
    return story.body.trim().slice(0, 160);
  }
  return '';
}

/**
 * Get reading time, return null when < 2 minutes
 */
export function getReadingTime(body?: string): number | null {
  if (!body) return null;

  const minutes = readingTime(body);
  return minutes >= 2 ? minutes : null;
}

/**
 * Get category counts for display
 */
export function getCategoryCounts(
  stories: Story[],
): { name: Category; count: number }[] {
  const counts = new Map<Category, number>();

  for (const story of stories) {
    counts.set(story.data.category, (counts.get(story.data.category) ?? 0) + 1);
  }

  return categories
    .filter((category) => counts.has(category))
    .map((category) => ({ name: category, count: counts.get(category) ?? 0 }));
}

/**
 * Section heading translations
 */
export { sectionHeadings };

/**
 * Plain-text teaser for the "What happened" section of a story body.
 */
export function whatHappened(
  body: string | undefined,
  locale: Locale,
  maxLength = 240,
): string {
  return storySection(body, sectionHeadings[locale].happened, maxLength);
}

/**
 * Plain-text teaser for the "What to watch" section of a story body.
 */
export function whatToWatch(
  body: string | undefined,
  locale: Locale,
  maxLength = 240,
): string {
  return storySection(body, sectionHeadings[locale].watch, maxLength);
}
