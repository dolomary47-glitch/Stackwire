#!/usr/bin/env node
/**
 * One-shot migration: parse src/content/{news,news-fr}/*.md and upsert into
 * Supabase. Requires temporary anon write policies (see seed notes) and the
 * SUPABASE_URL / SUPABASE_KEY vars from .env.local.
 * Run: node scripts/seed-supabase.mjs
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { createClient } from '@supabase/supabase-js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

const env = Object.fromEntries(
  readFileSync(join(ROOT, '.env.local'), 'utf8')
    .split('\n')
    .filter((l) => l.includes('='))
    .map((l) => l.split('=').map((s) => s.trim())),
);
const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_KEY);

const COLLECTIONS = { en: 'src/content/news', fr: 'src/content/news-fr' };

const CATEGORY_NAMES = {
  Languages: { en: 'Languages', fr: 'Langages' },
  Frameworks: { en: 'Frameworks', fr: 'Frameworks' },
  'AI and tools': { en: 'AI and tools', fr: 'IA et outils' },
  Security: { en: 'Security', fr: 'Sécurité' },
  'Cloud and DevOps': { en: 'Cloud and DevOps', fr: 'Cloud et DevOps' },
  'Open source': { en: 'Open source', fr: 'Open source' },
  Industry: { en: 'Industry', fr: 'Industrie' },
};

const slugify = (s) => s.toLowerCase().replace(/\s+/g, '-');

function parseStory(file) {
  const raw = readFileSync(file, 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error(`No frontmatter in ${file}`);
  return { data: parse(m[1]), body: m[2].trim() };
}

const stories = {};
for (const [locale, dir] of Object.entries(COLLECTIONS)) {
  for (const file of readdirSync(join(ROOT, dir)).filter((f) => f.endsWith('.md'))) {
    const slug = basename(file, '.md');
    stories[slug] ??= {};
    stories[slug][locale] = parseStory(join(ROOT, dir, file));
  }
}

const must = (res, what) => {
  if (res.error) throw new Error(`${what}: ${res.error.message}`);
  return res.data;
};

// authors + topics
must(await supabase.from('authors').upsert({ name: 'Stackwire' }, { onConflict: 'name' }), 'authors');
must(
  await supabase.from('topics').upsert(
    Object.entries(CATEGORY_NAMES).map(([name, names], i) => ({
      slug: slugify(name),
      name_en: names.en,
      name_fr: names.fr,
      sort_order: i,
    })),
    { onConflict: 'slug' },
  ),
  'topics',
);
const topicRows = must(
  await supabase.from('topics').select('id, slug'),
  'topics read',
);
const topicId = Object.fromEntries(topicRows.map((t) => [t.slug, t.id]));

const authorRow = must(
  await supabase.from('authors').select('id').eq('name', 'Stackwire').single(),
  'author lookup',
);

// stories
for (const [slug, pair] of Object.entries(stories)) {
  const d = (pair.en ?? pair.fr).data;
  const { data: row, error } = await supabase
    .from('stories')
    .upsert(
      {
        slug,
        date: new Date(d.date).toISOString(),
        updated_at: d.updated ? new Date(d.updated).toISOString() : null,
        topic_id: topicId[slugify(d.category)] ?? null,
        author_id: authorRow.id,
        tags: d.tags ?? [],
        sources: d.sources ?? [],
        image: d.image ?? null,
        image_alt: d.imageAlt ?? null,
        cover: d.cover ?? null,
        cover_alt: d.coverAlt ?? null,
        featured: d.featured === true,
        draft: d.draft === true,
      },
      { onConflict: 'slug' },
    )
    .select('id')
    .single();
  if (error) throw new Error(`story ${slug}: ${error.message}`);

  for (const locale of ['en', 'fr']) {
    const t = pair[locale];
    if (!t) continue;
    const { error: terr } = await supabase.from('story_translations').upsert(
      {
        story_id: row.id,
        locale,
        title: t.data.title,
        summary: t.data.summary,
        excerpt: t.data.excerpt ?? null,
        why_it_matters: t.data.whyItMatters ?? null,
        body: t.body,
      },
      { onConflict: 'story_id,locale' },
    );
    if (terr) throw new Error(`translation ${slug}/${locale}: ${terr.message}`);
  }
  console.log(`seeded ${slug}`);
}
console.log('done');
