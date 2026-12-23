// Every internal link and asset path goes through url(), so the site works at
// the root of a domain and inside a sub-folder (see site.config.mjs).

const BASE = import.meta.env.BASE_URL; // always ends with "/" (set in astro.config)

export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  return (BASE.endsWith('/') ? BASE : BASE + '/') + clean;
}

/** Absolute URL, for canonical links, Open Graph and JSON-LD. */
export function absoluteUrl(path: string, site: URL | undefined): string {
  if (/^https?:/.test(path)) return path;
  return new URL(url(path), site ?? 'http://localhost:4321').toString();
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

/** True when `href` is the current page or one of its parents (for nav state). */
export function isCurrent(href: string, pathname: string): boolean {
  const target = url(href);
  if (target === url('/')) return pathname === target;
  return pathname.startsWith(target);
}
