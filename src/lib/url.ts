// Prefix internal links with the configured base path, so the site works both at a
// domain root and under a GitHub Pages project path (e.g. /portfolio/).
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
