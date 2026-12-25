# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

This is the marketing site for IngestLead, an AI-powered outbound (GTM) service that books qualified meetings for B2B teams; its one offer is a free test campaign, with pricing shared on a strategy call. The audience is B2B founders and sales leaders deciding whether outbound is worth running. Stack: Astro 6 + Tailwind CSS 4 + React, deployed on Cloudflare Workers. Until the switch is approved, the live site is still the static page in `agencygtm.framer.website/`, published by GitHub Pages from `main`. Its `index.html` and `_astro/` folder are generated from the Astro build: never edit them by hand. Change `src/`, then run `npm run export:static` and commit the result.

## Documentation

All brand, color and typography decisions live in `docs/brand-guide.md`. Read it before any design decision.

## Workflow

Work on a branch; nothing merges to `main` (which publishes the site) without the owner's approval. Never invent proof: no made-up testimonials, logos, numbers or stock portraits next to real names.

## File structure

- Components: `src/components/`, PascalCase `.astro` files (e.g. `HeroSection.astro`).
- Pages: `src/pages/`, lowercase with hyphens.
- Styles and tokens: `src/styles/global.css`, under `@theme`.

## Component rules (IMPORTANT)

- Before building any UI, check `/design-system` for an existing component.
- If one matches, import and reuse it. Never rebuild it.
- If none matches, build it in `src/components/`, add it to `src/pages/design-system.astro` with its name and file path, then use it.
- The design system page must always show every reusable component.
- Section components take their content as props, with the homepage copy as defaults. To reuse a section on another page, pass new props; don't copy the markup.
- Icons come from `Icon.astro` (SVG bodies in `src/data/icons.ts`). Add new icons there, not inline.

## Styling rules

- All colors and fonts are Tailwind tokens in the `@theme` block of `src/styles/global.css`.
- Use Tailwind utility classes with those tokens. Never hard-code hex values or font names in components.
- To add a color or font, add it to `@theme` first.

## Image handling

- Content images go in `src/assets/images/`, not `public/`. If you find images in `public/images/`, move them and update the references.
- Use Astro's `<Image>` from `astro:assets` with imported images and explicit `width` and `height`.
- For R2 images, add the domain to `image.domains` or `image.remotePatterns` in `astro.config.mjs`, then use `<Image>`. Never fall back to `<img>` because the config is missing.
- For third-party URLs you don't control, use `<img>` with `width` and `height`.
- Every `<Image>` gets `width`, `height` and `quality={80}`. Responsive images also get `widths` (1x and 2x) and `sizes`.
- Above-the-fold images: `loading="eager"`, `fetchpriority="high"`, `decoding="sync"`. Everything else is lazy.
- `public/` holds only favicons, `logo.svg`, `robots.txt` and OG images.
- Every image needs descriptive `alt` text.

## Performance rules

- Fonts are self-hosted with `@fontsource` or `@fontsource-variable`, imported in `global.css`. No Google Fonts links or preconnect hints.
- Avoid `will-change`.
- Use `content-visibility: auto` with `contain-intrinsic-size: auto 600px` (the `cv-auto` class) only on heavy, self-contained below-fold sections. Never on headers, heroes, sticky elements, the footer, anchor-target sections, or sections whose JS needs layout first.
- No render-blocking external stylesheets. All CSS and fonts are same-origin (`_astro/`).

## Visual work

Load the `/frontend-design` skill before any visual work.

## After every set of code changes

Run `npm run lint:fix`, then `npm run lint`, before reporting the work as done.
