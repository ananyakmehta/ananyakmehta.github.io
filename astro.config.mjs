// @ts-check
import { defineConfig } from 'astro/config';

import svelte from '@astrojs/svelte';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages deployment target: https://ananyakmehta.github.io/ — served from the root
  // because the repository is named ananyakmehta.github.io.
  site: 'https://ananyakmehta.github.io',
  base: '/',
  integrations: [svelte()]
});