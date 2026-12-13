export const categories = [
  'Languages',
  'Frameworks',
  'AI and tools',
  'Security',
  'Cloud and DevOps',
  'Open source',
  'Industry',
] as const;

export type Category = (typeof categories)[number];

export function categorySlug(category: Category): string {
  return category.toLowerCase().replace(/\s+/g, '-');
}

export function categoryFromSlug(slug: string): Category | undefined {
  return categories.find((category) => categorySlug(category) === slug);
}
