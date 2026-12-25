import eslintPluginAstro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default [
  {
    ignores: [
      'dist/', '.astro/', '.wrangler/', 'node_modules/', '_site/', 'hts-cache/', 'my-app/',
      'agencygtm.framer.website/', 'framerusercontent.com/', '.claude/', '.new-site/', 'drop image/',
      'index.html', 'gs_carousel.html',
    ],
  },
  ...tseslint.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
];
