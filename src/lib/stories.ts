import { marked } from 'marked';
import { supabase } from '../db/supabase';
import { ui, type UIStrings } from '../i18n/ui';
import type { Locale } from '../i18n/config';
import { localizePath } from '../i18n/utils';
import {
  categories,
  categorySlug,
  type Category,
} from './categories';

export interface StoryData {
  title: string;
  summary: string;
  date: Date;
  updated?: Date;
  category: Category;
  tags: string[];
  author: string;
  image?: string;
  imageAlt?: string;
  cover?: string;
  coverAlt?: string;
  excerpt?: string;
  featured: boolean;
  draft: boolean;
  whyItMatters?: string;
  sources: string[];
}

export interface Story {
  id: string;
  data: StoryData;
  body: string;
}

interface TranslationRow {
  locale: 'en' | 'fr';
  title: string;
  summary: string;
  excerpt: string | null;
  why_it_matters: string | null;
  body: string;
}

interface StoryRow {
  slug: string;
  date: string;
  updated_at: string | null;
  tags: string[] | null;
  sources: string[] | null;
  image: string | null;
  image_alt: string | null;
  cover: string | null;
  cover_alt: string | null;
  featured: boolean;
  draft: boolean;
  topics: { name_en: string } | { name_en: string }[] | null;
  authors: { name: string } | { name: string }[] | null;
  story_translations: TranslationRow[];
}

const sectionHeadings: Record<
  Locale,
  { happened: string; watch: string }
> = {
  en: { happened: 'What happened', watch: 'What to watch' },
  fr: { happened: "Ce qui s'est passé", watch: 'Quoi surveiller' },
};

let rowsPromise: Promise<StoryRow[]> | null = null;

/**
 * All stories with both translations, fetched once per build process.
 * RLS already hides drafts and scheduled stories; we filter again anyway.
 */
function fetchStoryRows(): Promise<StoryRow[]> {
  rowsPromise ??= (async () => {
    const { data, error } = await supabase
      .from('stories')
      .select(
        'slug,date,updated_at,tags,sources,image,image_alt,cover,cover_alt,featured,draft,topics(name_en),authors(name),story_translations(locale,title,summary,excerpt,why_it_matters,body)',
      );

    if (error) throw new Error(`Supabase stories fetch failed: ${error.message}`);
    return (data ?? []) as unknown as StoryRow[];
  })();
  return rowsPromise;
}

const one = <T>(value: T | T[] | null | undefined): T | undefined =>
  Array.isArray(value) ? value[0] : (value ?? undefined);

function toStory(row: StoryRow, locale: Locale): Story | null {
  const translation = row.story_translations.find((t) => t.locale === locale);
  if (!translation) return null;

  const topic = one(row.topics);
  const author = one(row.authors);
  const date = new Date(row.date);

  return {
    id: row.slug,
    body: translation.body,
    data: {
      title: translation.title,
      summary: translation.summary,
      date,
      updated: row.updated_at ? new Date(row.updated_at) : undefined,
      category: (topic?.name_en ?? '') as Category,
      tags: row.tags ?? [],
      author: author?.name ?? '',
      image: row.image ?? undefined,
      imageAlt: row.image_alt ?? undefined,
      cover: row.cover ?? undefined,
      coverAlt: row.cover_alt ?? undefined,
      excerpt: translation.excerpt ?? undefined,
      featured: row.featured,
      draft: row.draft,
      whyItMatters: translation.why_it_matters ?? undefined,
      sources: row.sources ?? [],
    },
  };
}

/**
 * Published, non-future stories for one locale, newest first.
 * Mirrors UC-10: drafts and scheduled stories stay hidden.
 */
export async function getPublishedStories(
  locale: Locale = 'en',
): Promise<Story[]> {
  const now = Date.now();
  const rows = await fetchStoryRows();

  return rows
    .filter((row) => !row.draft && new Date(row.date).getTime() <= now)
    .map((row) => toStory(row, locale))
    .filter((story): story is Story => story !== null)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getStoryPairs(): Promise<
  { en: Story; fr: Story }[]
> {
  const rows = await fetchStoryRows();
  const now = Date.now();

  return rows
    .filter((row) => !row.draft && new Date(row.date).getTime() <= now)
    .map((row) => ({ en: toStory(row, 'en'), fr: toStory(row, 'fr') }))
    .filter(
      (pair): pair is { en: Story; fr: Story } =>
        pair.en !== null && pair.fr !== null,
    )
    .sort((a, b) => b.en.data.date.getTime() - a.en.data.date.getTime());
}

/**
 * Render the story's Markdown body to an HTML string for `set:html`.
 */
export async function renderStory(story: Story): Promise<{ html: string }> {
  const html = await marked.parse(story.body, { async: true });
  return { html };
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
    counts.set(story.data.category as Category, (counts.get(story.data.category as Category) ?? 0) + 1);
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
