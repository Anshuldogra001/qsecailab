// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { SITE_URL, BASE_PATH } from './site.config.mjs';

if (SITE_URL.includes('localhost') && process.argv.includes('build')) {
  console.warn(
    '\n[qsecai] SITE_URL is still http://localhost:4321. Canonical links and the sitemap\n' +
      '          will point there. Set SITE_URL (see site.config.mjs) before deploying.\n',
  );
}

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/404') }),
    // Copy the Apache settings file (dotfiles in public/ are skipped by the build).
    {
      name: 'copy-htaccess',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          await copyFile('server/.htaccess', fileURLToPath(new URL('.htaccess', dir)));
        },
      },
    },
  ],
  prefetch: false,
  devToolbar: { enabled: false },
});
