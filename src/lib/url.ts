const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the deploy base path (needed on <user>.github.io/<repo>/). */
export function url(path = ''): string {
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

/** URL for a page (always with trailing slash, matching the static output). */
export function pageUrl(path = ''): string {
  const u = url(path);
  return u.endsWith('/') ? u : `${u}/`;
}
