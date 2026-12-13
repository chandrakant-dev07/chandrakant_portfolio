export type ActivePage = 'home' | 'process' | 'faq';

export function resolvePageFromHash(hash: string): ActivePage {
  const normalized = hash.replace(/^#/, '').trim().toLowerCase();
  if (normalized === 'process') return 'process';
  if (normalized === 'faq') return 'faq';
  return 'home';
}

export function resolvePageFromLocation(
  pathname: string,
  hash: string
): ActivePage {
  const hashPage = resolvePageFromHash(hash);
  if (hashPage !== 'home') {
    return hashPage;
  }

  const normalizedPath = pathname.replace(/^\/+|\/+$/g, '').trim().toLowerCase();
  if (normalizedPath === 'process') return 'process';
  if (normalizedPath === 'faq') return 'faq';
  return 'home';
}

export function buildNavigationUrl(href: string): string {
  const cleanId = href.replace(/^[#/]+/, '').trim().toLowerCase();
  if (!cleanId || cleanId === 'top') return '/';
  if (cleanId === 'process') return '/process';
  if (cleanId === 'faq') return '/faq';
  return `/#${cleanId}`;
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
