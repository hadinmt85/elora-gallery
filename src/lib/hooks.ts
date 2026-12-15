export function productHref(slug: string): string {
  return `/product/${encodeURIComponent(slug)}`;
}

export function categoryHref(slug: string): string {
  return `/category/${encodeURIComponent(slug)}`;
}

export function postHref(slug: string): string {
  return `/blog/${encodeURIComponent(slug)}`;
}

export function normalizeSlug(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
