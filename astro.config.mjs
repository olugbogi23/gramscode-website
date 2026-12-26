// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://olugbogi23.github.io',
  output: 'static',
  adapter: cloudflare({ imageService: 'compile' }),
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    // Only scan the Astro source; the static mirror folders in the repo root are not part of the app.
    optimizeDeps: { entries: ['src/**/*.astro'] },
  },
});
