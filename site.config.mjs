// ---------------------------------------------------------------------------
// WHERE THE SITE LIVES  (the only file you edit to change the address)
// ---------------------------------------------------------------------------
// SITE_URL  The address of the server, with no path. Used for canonical links,
//           the sitemap, RSS and social previews.
// BASE_PATH The sub-folder the site sits in. Use "/" at the root of a domain,
//           or for example "/qsecai/" for https://example.ac.in/qsecai/.
//
// Both can be overridden when building, without editing this file:
//   SITE_URL=https://example.ac.in BASE_PATH=/qsecai/ npm run build
// The GitHub Pages workflow in .github/workflows/ sets them automatically.
// ---------------------------------------------------------------------------

// The final address is not decided yet (see CONTENT-TODO.md). Replace this
// with the real one before deploying to a university server.
const DEFAULT_SITE_URL = 'http://localhost:4321';
const DEFAULT_BASE_PATH = '/';

function normaliseBase(b) {
  let base = (b || '/').trim();
  if (!base.startsWith('/')) base = '/' + base;
  if (!base.endsWith('/')) base = base + '/';
  return base;
}

export const SITE_URL = (process.env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');
export const BASE_PATH = normaliseBase(process.env.BASE_PATH || DEFAULT_BASE_PATH);
