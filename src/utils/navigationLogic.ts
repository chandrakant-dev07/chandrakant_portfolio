export type ActivePage = 'home' | 'process' | 'faq';

export function resolvePageFromHash(hash: string): ActivePage {
  const normalized = hash.replace(/^#/, '').trim().toLowerCase();
  if (normalized === 'process') return 'process';
  if (normalized === 'faq') return 'faq';
  return 'home';
}

export function filterItemsByCategory<T extends { category: string }>(
  items: readonly T[],
  category: string
): T[] {
  if (category === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}
