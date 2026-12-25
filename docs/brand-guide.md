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
| `#f1f2f6` | Section background, used for the hero frame and every section except Problem and Proof |
| `#e9ebf0` | Darker background for the Problem and Proof sections, plus the frames of case cards and unselected tabs |
| `#4b5563` | Secondary body text (hero lead, nav links, eyebrow text, card copy) |
| `#9ca3af` | Faded text (the "old" line in the Problem headline) |
| `#cbdcec` | Gradient midpoint (pale blue) |
| `#5b6cf9` | Indigo accent: card labels, icons, step-number badges, "target" figures |
| `#030817` | Navy button hover |
| `#dde0e8` | The 1px hairline inside every white card (`--card-line`) |
| `#4a7eff` | Eyebrow outline gradient end (`linear-gradient(255deg, #f5c240 0%, #4a7eff 100%)`) |
| `#8fb6f5` | Light blue for chip borders and gradient lines |
| `#e8ebf0` / `#dfe3ea` | Card and input borders, dividers inside cards |
| `#f1f3f8` / `#f6f7fa` | Inner fills: mock-screen chips, stat tiles, card footers |
| `#e1e7fa` / `#edefff` | Soft indigo fills behind avatars and icons |
| `#dc2626` on `#fee2e2` | Negative state ("Pipeline you are missing", "Generic positioning", crosses in Why Us) |
| `#16a34a` / `#15803d` on `#c7ffdc`, outlined `#76ffa7` | Positive state (ticks, "Shared", completed steps) |

### Gradients

- **Brand gradient:** the `--brand-gradient` token above.
- **Frames** (feature cards, calculator, comparison, process pictures, offer card, founder photo): the brand gradient, 8px thick with an 8px corner (`--frame`).
- **Problem section glow:** a CSS dome rising from the bottom edge, blue to pale blue to gold.
- **Visual panel background** (How It Works, Services, Case Studies): one radial gradient from gold at the top right, through pale blue, to blue at the bottom left (`GradientPanel`).

## Cards

Build every new card from one of these. The three-card "Our Point of View" row is the model.

- **Framed card** (point cards, calculator, comparison, quote, offer): an 8px brand-gradient frame around a white panel, both with 8px corners.
- **Hairline:** every white card has a 1px line inside its edge, `box-shadow: var(--card-line)`.
- **Small floating cards** (rows, chips and stats on a gradient panel): 4px corners, hairline plus `var(--card-shadow)`. Build them with `MockCard`.
- **Case card:** a 12px grey frame that turns into the brand gradient on hover. The whole card is the link.
- **Sample data** always carries a small "Example" label in the corner of its panel (the `note` prop on `GradientPanel`).

## Typography

**Family:** Geist, with fallbacks `system-ui, -apple-system, "Segoe UI", sans-serif`. It is the only typeface, used for headings and body.

**Weights:** 400 (body), 500 (headings, labels, buttons, names), 600 (bold phrases inside body, the logo in cards, numbers). There is no 700.

The hero is fluid and scales with the screen. Everything below it uses fixed sizes measured on the reference template, stepping down below 1200px and 810px. All sizes are tokens in `src/styles/global.css`; the measurements are in `docs/template-measurements.md`.

| Role | Size (rem) | Weight | Line height | Letter spacing |
|---|---|---|---|---|
| h1 (hero) | `clamp(2.5rem, 3.7vw, 5.5rem)` | 500 | 1.15 | -0.03em |
| Lead (hero) | `clamp(1.0625rem, 1.3vw, 1.625rem)` | 400 | 1.5 | 0 |
| Button (hero) | `clamp(1rem, 1.15vw, 1.375rem)` | 500 | 1 | 0 |
| h2 (section heading) | `3rem`, 2.75 tablet, 1.75 phone | 500 | 1.2 | -0.03em, `text-wrap: balance` |
| h3 (panel, case study, offer title) | `2rem`, 1.5 tablet, 1.13 phone | 500 | 1.2 | 0 |
| h4 (card and step title, quote) | `1.4rem`, 1.25 tablet, 1.13 phone | 500 | 1.3 | 0 |
| h5 (small card title) | `1.13rem`, 1 phone | 500 | 1.3 | 0 |
| Lead (section intro, step text, FAQ question) | `1.13rem`, 1 phone | 400 | 1.5 | 0 |
| Body, tabs, eyebrow label | `1rem` | 400 | 1.5 | 0 |
| Button (body sections), form label | `0.9rem` | 500 | 1.25 | 0 |
| Card label, tag, caption | `0.88rem` | 500 | 1.2 | 0 |
| Nav links | `1rem` | 400 | normal | 0 |
| Form hint, tiny label | `0.75rem` | 400 | 1.4 | 0 |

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
| `--page` | `1200px`, the content column of every body section |
| `--edge` (side padding of every section) | Centres the 1200px column, never less than `--gutter`: 40px, or 16px on phones |
| `--section-y` | 72px top and bottom, 48px on phones |
| `--section-y-lg` (Problem and Founder) | 100px, 72px on tablets, 48px on phones |
| `--head-gap` (heading to content) | 56px, 48px on tablets, 32px on phones |
| `--head-gap-sm` (point cards, calculator, comparison) | 48px, 32px on phones |
| Section heading block | 16px between label and heading. 490, 600 or 800px wide through the `width` prop on `SectionHeading` |
| Narrower blocks | Point cards 3 x 340px, comparison 768px, quote card 784px, FAQ 900px, calculator 1000px |
| Hero | Card inside a `#f1f2f6` frame (16px padding, 24px bottom). Top padding `calc(90px + 10vh)` (clears the nav), bottom `10vh`. Inner side padding `5vw`. Two columns `1.05fr / 1fr`, gap `4.5vw` |
| Navigation | Floating white bar, `max-width: 900px`, 16px × 24px padding, 32px from the top (16px on phones) |
| Tech Stack | 24px below the hero, 72px at the bottom |
| Card gaps | 16, 20 or 24px. Card padding 24 or 32px |

**Breakpoints**

- Below 1200px: headings and larger section padding step down.
- `max-width: 1100px`: the Problem cards go from 4 columns to 2.
- `max-width: 960px`: most multi-column layouts stack and the nav collapses to a menu button.
- Below 810px: phone type sizes, 16px side padding, 48px section padding, and the comparison and calculator stack.
- `prefers-reduced-motion: reduce`: all entrance, marquee and reveal motion is switched off and content shows immediately.

## Visual tone

- **Light and layered:** white cards on cool grey sections. The page is `#f1f2f6`; Problem and Proof step down to `#e9ebf0`.
- **One accent:** the blue-to-gold gradient frames important things (video, buttons, featured cards, the calculator). It is not used as a background wash for text.
- **Shown, not claimed:** product-like mock screens (prospect cards, emails, checklists, live-campaign panels) explain the work instead of stock imagery or invented statistics.
- **One column, fixed sizes:** body sections share a centred 1200px column with the template's sizes and padding. Only the hero scales with the screen.
- **Quiet, purposeful motion:** the nav drops in, hero items rise in sequence, sections rise once as they arrive, and logo rows slide slowly. Everything stops for reduced-motion users.

## Motion

Timed on the reference template. The classes and springs live in `src/styles/global.css`; the full list is in `docs/template-measurements.md`.

| What | How |
|---|---|
| Labels, headings, text blocks (`.reveal`, `.reveal-group`) | Rise 30px over 1.5s, `--spring`. The heading follows its label by 0.15s |
| Cards (`.reveal-card`) | Rise 50px over 0.8s, `--spring-card`. Set `--wait` to start one later than its neighbour |
| Problem and Process on desktop | The section pins and the scroll drives each step |
| Hover | 0.4s `--spring`. Buttons darken and glow, case cards gain the gradient frame, tabs turn white. Other cards have no hover effect |

## Do's and don'ts

**Do**

- Change only the existing homepage, section by section. Keep the live site's theme (Geist, navy, gold-to-blue gradients, gradient-outlined labels, the two greys) and its motion.
- Follow the section order and card structures of the reference template, https://agencygtm.framer.website/, written in IngestLead’s own words.
- Keep the hero as text on the left and video on the right, full width. Its height fits the content, with 10% of the screen height above and below.
- Use the spacing and type tokens for every body section. Check a new block against `docs/template-measurements.md` before choosing a size.
- Fit each section's height to its content. Keep the Tech Stack label close under the hero.
- Use only real, approved proof: the Talia quote ("Talia, Integrated Retail"), Afeez's LinkedIn details and photo.
- Offer only the free test campaign. Say that pricing is shared on the strategy call.
- Show real timings only when the owner has supplied them. Otherwise use neutral tags ("Before launch", "Launch").
- Keep pages fast: compressed images, no render-blocking requests, motion paused off-screen.

**Don't**

- Don't start a new site, a new design direction or a redesign.
- Don't use a centred, template-style hero stack, or force the hero to full screen height. It leaves an empty band.
- Don't stretch body sections past the 1200px column or scale their text with the screen. It made spacing and type too large.
- Don't add unnecessary spacing.
- Don't invent testimonials, client logos, numbers, ratings, timelines, house averages ("34% reply rate") or guarantees.
- Don't put stock or template portraits next to real names. Use initials avatars until a real photo exists.
- Don't call Integrated Retail a client or attach results to them.
- Don't show prices on the page.
- Don't use all-caps labels.

## Image treatment

- **Photos of people** (founder):
  - 452 x 426px on desktop, with `object-fit: cover`
  - inside an 8px brand-gradient frame, outer radius 10px, inner radius 8px, with a white name tag at the bottom left
  - in small call tiles: radius 8px, `object-position: center 25%`
  - no filters, overlays or shadows on the photo itself
- **Missing photos:** a navy (`#081439`) circle with white initials (weight 600), for example "IR" or "A". The circle may sit inside a 5px ring with a `#e3e6ec` border on a `#f6f7fa` fill.
- **Video:**
  - 16:9 player, radius 10px
  - inside a 6px `--brand-gradient` frame with radius 16px and shadow `0 30px 70px rgba(8, 20, 57, 0.18)`
  - poster or cover sits on navy with a gold radial glow (top right) and a blue radial glow (bottom left)
  - play button: 132×88px, radius 12px, brand gradient, shadow `0 12px 34px rgba(0, 0, 0, 0.35)`
- **Tool logos:**
  - white tiles, 100px square (72px on phones), radius 8px
  - logo at most 64% wide and 56% tall, radius 6px; wordmarks up to 80% wide and 40% tall, radius 0
  - tiles sit on gradient bands with faded ends, masked to fade at both sides
- **Hero background:**
  - white card with a square-grid image tiled at 1386px
  - a soft blue-to-gold glow image at 125% width
  - a grey noise tile (449×337px) at 25% opacity, masked to fade in from 22% to 87% of its height
- **Mock screens and cards:**
  - white, radius 10px, shadow `0 20px 40px rgba(8, 20, 57, 0.18)`
  - placed on the gradient visual panel (radius 12px)
  - small rows inside use radius 4–8px and shadow `0 8px 13px rgba(0, 0, 0, 0.08)`
- **Floating surfaces** (nav): shadow `0 6px 12.6px rgba(196, 200, 212, 0.5)`. Body cards have no shadow of their own.
- **Radius scale in use:**
  - 4px: outline button, eyebrow, small chips
  - 8px: buttons, tiles, inputs, gradient frames
  - 10–12px: cards, panels, framed photo
  - 14–16px: hero card, nav
- **Effects:**
  - The only filter is the blur-to-sharp reveal on the "clarity" highlight (`blur(8px)` to none).
  - Decorative images are `aria-hidden` with empty `alt`. Content images need descriptive `alt` text.
