# IngestLead brand guide

Source of truth: the live homepage, `agencygtm.framer.website/index.html` (hand-built HTML and CSS). The site has no Tailwind `@theme` block yet. The tokens below come from the page's `:root` custom properties, plus the literal values the page repeats. Every value here is copied from that file. Pixel values convert to rem at a 16px base.

## Brand overview

**What it is.** IngestLead is an outbound and go-to-market (GTM) service run by its founder, Afeez. It builds AI-powered outbound systems: market research, ICP definition, qualified lead lists, messaging, sending setup, reply handling and reporting. The entry offer is a free test campaign. Pricing is shared on a strategy call, never on the page.

**Who it's for.** B2B companies and agencies with a clear offer and someone ready to take sales calls.

**Personality.** Plain-spoken, careful and honest. Its claims come from what IngestLead actually does: qualify companies before buying data, check signals before messaging, and have a person approve every campaign before anything is sent. It never borrows results it hasn't earned.

**Mood.** Light, calm and technical. Cool greys and white surfaces, deep navy for weight, a blue-to-gold gradient for energy, and soft motion.

## Name and logo

**Name.** Write it as one word: **IngestLead**. Capital I, capital L, everything else lower case. Never "Ingest Lead", "Ingestlead" or "INGESTLEAD", and never the earlier names (gramscode, DemandGTM). The name says what the company does: it takes in the right leads (research, signals, qualification) and turns them into meetings.

**Wordmark.** Geist, "Ingest" in medium (500) and "Lead" in bold (700), tracked tight (-0.025em), set in ink. The weight change is the only thing that splits the word; both halves use the same colour.

**Mark.** A white L on a navy tile with rounded corners (radius 8 on a 32 grid), with an arrow coming into the corner of the L: a lead arriving and being taken in. The tile always stays navy, so the same mark works on light and dark backgrounds. Use `LogoMark.astro` and `Logo.astro`. The favicon is `public/favicon.svg`.

**Spacing.** Keep the mark and wordmark 12px apart at header size (34px mark, 22–26px word). Don't recolour, rotate, outline or add effects to either.

## Color tokens

### Defined tokens (`:root`)

| Token | Value | Use |
|---|---|---|
| `--ink` | `#111111` | Headings, primary text, names, numbers, icons in neutral UI |
| `--text` | `#374151` | Body copy in sections and cards |
| `--muted` | `#6b7280` | Hints, captions, secondary labels, notes under numbers |
| `--navy` | `#081439` | Primary buttons, outline button border, initials avatars, video background, step badges |
| `--blue` | `#1374ff` | Link hover, focus ring, gradient start, input focus |
| `--gold` | `#f5c240` | Gradient end, highlight frames |
| `--line` | `rgba(17, 17, 17, 0.08)` | Hairline borders (menu button, dividers) |
| `--brand-gradient` | `linear-gradient(255deg, #f5c240 0%, #cbdcec 64.8%, #1374ff 100%)` | Button underbar, video frame, play button, the "clarity" highlight, card frames |

### Recurring values (not tokens yet)

| Value | Use |
|---|---|
| `#ffffff` | Page background, cards, the nav bar, the hero card |
| `#f1f2f6` | Light section background (hero frame, Tech Stack and alternating sections) |
| `#e9ebf0` | Darker section background. It alternates with `#f1f2f6`, so two neighbouring sections never share a colour |
| `#4b5563` | Secondary body text (hero lead, nav links, eyebrow text, card copy) |
| `#9ca3af` | Faded text (the "old" line in the Problem headline) |
| `#cbdcec` | Gradient midpoint (pale blue) |
| `#5b6cf9` | Indigo accent: card labels, icons, step-number badges, "target" figures |
| `#0d1f57` | Navy button hover |
| `#4a7eff` | Eyebrow outline gradient end (`linear-gradient(255deg, #f5c240 0%, #4a7eff 100%)`) |
| `#8fb6f5` | Light blue for chip borders and gradient lines |
| `#e8ebf0` / `#dfe3ea` | Card and input borders, dividers inside cards |
| `#f1f3f8` / `#f6f7fa` | Inner fills: mock-screen chips, stat tiles, card footers |
| `#e1e7fa` / `#edefff` | Soft indigo fills behind avatars and icons |
| `#dc2626` on `#fee2e2` | Negative state ("Pipeline you are missing", "Generic positioning", crosses in Why Us) |
| `#16a34a` / `#15803d` on `#dcfce7` | Positive state (ticks, "Shared", completed steps) |

### Gradients

- **Brand gradient:** the `--brand-gradient` token above.
- **Frame gradient** (feature cards and the calculator): `linear-gradient(20deg or 80deg, #1374ff 0%, #cbdcec 45–50%, #f5c240 100%)`.
- **Visual panel background** (How It Works, Services, Case Studies): a radial gold glow at the top right, a radial blue glow at the bottom left, over `linear-gradient(180deg, #cbdcec 0%, #8fb6f5 100%)`.

## Typography

**Family:** Geist, with fallbacks `system-ui, -apple-system, "Segoe UI", sans-serif`. It is the only typeface, used for headings and body.

**Weights:** 400 (body), 500 (headings, labels, buttons, names), 600 (bold phrases inside body, the logo in cards, numbers). There is no 700.

Sizes are fluid `clamp()` values that scale with the screen width.

| Role | Size (rem) | Weight | Line height | Letter spacing |
|---|---|---|---|---|
| h1 (hero) | `clamp(2.5rem, 3.7vw, 5.5rem)` | 500 | 1.15 | -0.03em |
| Problem headline | `clamp(1.875rem, 3.4vw, 4.5rem)` | 500 | 1.15 | -0.03em |
| h2 (section heading) | `clamp(1.75rem, 3.1vw, 4rem)` | 500 | 1.15 | -0.03em, `text-wrap: balance` |
| h3, large (Case Studies, Services) | `clamp(1.5rem, 2.2vw, 2.75rem)` | 500 | 1.2 | -0.02em |
| h3, card title | about 1.4–1.45em of the card text | 500 | 1.25 | -0.015em |
| Lead (hero) | `clamp(1.0625rem, 1.3vw, 1.625rem)` | 400 | 1.5 | 0 |
| Section intro | `clamp(1rem, 1.2–1.3vw, 1.4375–1.625rem)` | 400 | 1.5 | 0 |
| Body in cards | `clamp(0.9375rem, 1.05–1.15vw, 1.3125–1.375rem)` | 400 | 1.6 | 0 |
| Eyebrow label | `clamp(0.875rem, 1.1vw, 1.25rem)` | 400 | 1.5 | 0 |
| Button (large) | `clamp(1rem, 1.15vw, 1.375rem)` | 500 | 1 | 0 |
| Nav links | `1rem` | 400 | normal | 0 |
| Small / caption | `0.8125–0.875rem`, or 0.8–0.9em | 400 | 1.45 | 0 |

**Rules**

- Headings use weight 500, never bold, with tight negative tracking.
- Body copy is `--text` or `#4b5563`. Headings and key words are `--ink`.
- Use `<strong>` (600) for the key phrase in a lead line, such as "AI-powered outbound".
- Labels use sentence case. No all-caps.
- Keep reading lines under about 70 characters (`max-width: 68ch` on long paragraphs, `42em` on quotes).
- Paragraphs and list items use `text-wrap: pretty` so lines never end on a single dangling word.

## Spacing and layout

| Token / rule | Value |
|---|---|
| `--edge` (side padding of every section) | `calc(16px + 5vw)`, which lines content up with the hero text. 28px on phones |
| Section padding (most sections) | `clamp(48px, 4.5vw, 96px)` top and bottom (3rem–6rem) |
| `--section-y` (Problem section) | `clamp(64px, 6.5vw, 128px)` (4rem–8rem). 56px on phones |
| `--head-gap` (heading to content) | `clamp(32px, 3.4vw, 64px)` (2rem–4rem). 32px on phones |
| Section heading block | Centred column, 16px gap between label and heading, `max-width: min(100%, 80vw)` |
| Hero | Card inside a `#f1f2f6` frame (16px padding, 24px bottom). Top padding `calc(90px + 10vh)` (clears the nav), bottom `10vh`. Inner side padding `5vw`. Two columns `1.05fr / 1fr`, gap `4.5vw` |
| Navigation | Floating white bar, `max-width: 900px`, 16px × 24px padding, 32px from the top (16px on phones) |
| Tech Stack | Top `clamp(16px, 1.6vw, 32px)`, bottom `clamp(40px, 3.6vw, 72px)`. Logo rows keep `10vw` side space on desktop |
| `--max` | `1240px`. Only used by the `.wrap` helper; sections span the full width between `--edge` |
| Grid gaps | Cards `clamp(14–16px, 1.4–2vw, 28–40px)`; inner lists 0.7–1.3em |

**Breakpoints**

- `max-width: 1100px`: the Problem cards go from 4 columns to 2.
- `max-width: 960px` (phones and small tablets): every multi-column layout stacks to one column, `--edge` becomes 28px, the nav collapses to a menu button, and section headings use the full width.
- `prefers-reduced-motion: reduce`: all entrance, marquee and reveal motion is switched off and content shows immediately.

## Visual tone

- **Light and layered:** white cards on cool grey sections. The two greys (`#f1f2f6`, `#e9ebf0`) alternate down the page.
- **One accent:** the blue-to-gold gradient frames important things (video, buttons, featured cards, the calculator). It is not used as a background wash for text.
- **Shown, not claimed:** product-like mock screens (prospect cards, emails, checklists, live-campaign panels) explain the work instead of stock imagery or invented statistics.
- **Full width and aligned:** content runs edge to edge between the hero's text edges, and text scales with the screen. Nothing floats narrow in the middle.
- **Quiet, purposeful motion:** the nav drops in, hero items rise in sequence, sections rise once as they arrive, and logo rows slide slowly. Short durations; everything stops for reduced-motion users.

## Do's and don'ts

**Do**

- Change only the existing homepage, section by section. Keep the live site's theme (Geist, navy, gold-to-blue gradients, gradient-outlined labels, the two greys) and its motion.
- Follow the section order and card structures of the reference template, https://agencygtm.framer.website/, written in IngestLead’s own words.
- Keep the hero as text on the left and video on the right, full width. Its height fits the content, with 10% of the screen height above and below.
- Line content up with the hero edges (`--edge`) and let text scale with the screen width.
- Fit each section's height to its content. Keep the Tech Stack label close under the hero.
- Use only real, approved proof: the Talia quote ("Talia, Integrated Retail"), Afeez's LinkedIn details and photo.
- Offer only the free test campaign. Say that pricing is shared on the strategy call.
- Show real timings only when the owner has supplied them. Otherwise use neutral tags ("Before launch", "Launch").
- Keep pages fast: compressed images, no render-blocking requests, motion paused off-screen.

**Don't**

- Don't start a new site, a new design direction or a redesign.
- Don't use a centred, template-style hero stack, or force the hero to full screen height. It leaves an empty band.
- Don't let narrow content float in the middle of a wide screen. It "looks built with AI".
- Don't add unnecessary spacing.
- Don't invent testimonials, client logos, numbers, ratings, timelines, house averages ("34% reply rate") or guarantees.
- Don't put stock or template portraits next to real names. Use initials avatars until a real photo exists.
- Don't call Integrated Retail a client or attach results to them.
- Don't show prices on the page.
- Don't use all-caps labels.

## Image treatment

- **Photos of people** (founder):
  - square (1:1) with `object-fit: cover`
  - inside a 3px brand-gradient frame (`linear-gradient(20deg, #1374ff, #cbdcec, #f5c240)`), outer radius 20px, inner radius 17px
  - in small call tiles: radius 8px, `object-position: center 25%`
  - no filters, overlays or shadows on the photo itself
- **Missing photos:** a navy (`#081439`) circle with white initials (weight 600), for example "IR" or "A". The circle may sit inside a 5px ring with a `#e3e6ec` border on a `#f6f7fa` fill.
- **Video:**
  - 16:9 player, radius 10px
  - inside a 6px `--brand-gradient` frame with radius 16px and shadow `0 30px 70px rgba(8, 20, 57, 0.18)`
  - poster or cover sits on navy with a gold radial glow (top right) and a blue radial glow (bottom left)
  - play button: 132×88px, radius 12px, brand gradient, shadow `0 12px 34px rgba(0, 0, 0, 0.35)`
- **Tool logos:**
  - white tiles, `clamp(76px, 7vw, 136px)` square, radius 8px
  - logo at most 64% wide and 56% tall, radius 6px; wordmarks up to 80% wide and 40% tall, radius 0
  - tiles sit on gradient bands with faded ends, masked to fade at both sides
- **Hero background:**
  - white card with a square-grid image tiled at 1386px
  - a soft blue-to-gold glow image at 125% width
  - a grey noise tile (449×337px) at 25% opacity, masked to fade in from 22% to 87% of its height
  - the same glow sits at the bottom of the Problem section
- **Mock screens and cards:**
  - white, radius 10px, shadow `0 20px 40px rgba(8, 20, 57, 0.18)`
  - placed on the gradient visual panel (radius 12px)
  - small rows inside use radius 4–8px and shadow `0 8px 13px rgba(0, 0, 0, 0.08)`
- **Floating surfaces** (nav, testimonial card): shadow `0 6px 12.6px rgba(196, 200, 212, 0.5)`, or at 0.35 opacity for cards.
- **Radius scale in use:**
  - 4px: outline button, eyebrow, small chips
  - 8px: buttons, tiles, inputs
  - 10–12px: cards and panels
  - 14–16px: framed cards, hero card, nav
  - 20px: framed photo and grouped card wrapper
- **Effects:**
  - The only filter is the blur-to-sharp reveal on the "clarity" highlight (`blur(8px)` to none).
  - Decorative images are `aria-hidden` with empty `alt`. Content images need descriptive `alt` text.
