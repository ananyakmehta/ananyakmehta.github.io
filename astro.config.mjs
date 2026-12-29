// @ts-check
import { defineConfig } from 'astro/config';

import svelte from '@astrojs/svelte';

export default defineConfig({
  // Served by GitHub Pages from the root, because the repository is ananyakmehta.github.io.
  site: 'https://ananyakmehta.github.io',
  base: '/',
  // The single seater had its own page on the earlier site; links to it land on its card.
  redirects: { '/projects/cad-car/': '/experience/#car' },
  devToolbar: { enabled: false },
  integrations: [svelte()],
});
