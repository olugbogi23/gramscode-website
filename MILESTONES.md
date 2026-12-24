# gramscode homepage plan

## Scope

Rebuild **the homepage only** (`agencygtm.framer.website/index.html`), one section at a time, following the section order of the current site, https://agencygtm.framer.website/ (the hero layout follows pipeline.tech). The wording is gramscode's own, not copied. Other pages (About, Blogs, Case Studies and the rest) stay as they are.

## Approach

- The Framer homepage is replaced with a plain, hand-built page. Framer deletes or redraws anything that changes its layout, so restructuring inside it is not possible.
- No Framer runtime. Simple reveal animations taken from the live site; off for visitors who ask for reduced motion.
- Fonts (Geist), logo and colours carry over from the current site.
- Nothing is invented: no client logos, numbers, testimonials or ratings unless they are real and approved.

## How changes are made

- All rebuild work collects on one branch, `homepage/rebuild`, made from `main`.
- Each section gets its own branch from `homepage/rebuild`, created before building starts. Changes you ask for happen on that section's branch.
- A section is merged into `homepage/rebuild` once you approve it.
- The live homepage keeps the current Framer version until you approve the rebuilt page. Then `homepage/rebuild` is merged into `main`, which publishes it.

## Already live (on `main`)

- gramscode logo and name in place of AgencyGTM.
- Template testimonials, team and founder hidden.
- Booking works: your Cal.com calendar (`olugbogi-afeez-xprnub/30min`) replaced Framer's placeholder.

## Sections

The page follows the section order of https://agencygtm.framer.website/. Each row is that site's section and what gramscode puts there. Sections already built keep their branch names.

| # | Template section | gramscode section | Branch | Status |
|---|---|---|---|---|
| 1 | Hero | Hero with video | `homepage/s1-hero` | Approved |
| 2 | "Trusted by" logo strip | Tech Stack logo strip (no client logos until real ones exist) | `homepage/s2-logos` | Approved |
| 3 | Problem: "You have a clarity problem" | Problem | `homepage/s3-problem` | Approved |
| 4 | System: four steps | How It Works | `homepage/s4-how-it-works` | Approved |
| 5 | Case Studies | Case Studies: Integrated Retail | `homepage/s8-case-studies` | In progress |
| 6 | "Three things the GTM industry will not say out loud" | Honest truths about outbound | not started | Not started |
| 7 | The Real Cost calculator | Pipeline-gap calculator (visitor enters their own numbers) | not started | Not started |
| 8 | Testimonials | Proof: Talia's quote | `homepage/s6-proof` | Approved |
| 9 | Why Us comparison | Why gramscode vs most agencies | not started | Not started |
| 10 | Seamless Process: "Go live in under 3 weeks" | Process timeline | not started | Not started |
| 11 | Services (gramscode only) | Free test campaign | `homepage/s5-services` | Approved; moves here |
| 12 | Founder | Founder: Afeez | `homepage/s7-founder` | Built, waiting for approval |
| 13 | FAQ: "Common queries" | FAQ | not started | Not started |
| 14 | Closing call to action | Closing call to action with the Cal.com booking calendar | not started | Not started |
| 15 | Footer | Footer | not started | Not started |

Notes:

- **Tech Stack** appears twice on the template (a logo strip under the hero and a Tech Stack section near the end). gramscode has no client logos yet, so the Tech Stack strip fills the slot under the hero and is not repeated.
- **Services** has no matching template section. It sits after the process, just before the founder.
- **Case Studies** uses the template's card: image on the left; logo, title, summary, a row of facts and a link on the right. Integrated Retail paused the work, so the card shows what was done (scope, focus) and no result figures, and does not call them a client.
- **Real Cost calculator** shows only the visitor's own numbers; no invented averages.
- New sections still need content from you: the honest truths, the Why Us comparison, process timings, and FAQ answers.

### Still needed from you

- The video link (hero).
- A form link for test-campaign applications (the Apply buttons go to Cal.com for now).
- Social links for the footer.
- Talia's surname and role, if they should be shown; an Integrated Retail logo, if they supply one.

### Launch
Full desktop and phone check, then merge `homepage/rebuild` into `main` with your approval.

## Photos (Cloudflare)

Photos (founder, video cover, client logos) will be stored on Cloudflare R2 and linked from the page. Needs access to your Cloudflare account; the founder photo is in the repo for now.

## Replaced

- `homepage/h2-video`: the video section below the Framer hero. Replaced by S1, which puts the video in the hero. Not merged.
- The old H3 to H7 steps (copy fixes, founder, proof, links, cleanup) are covered by the sections above. The rebuild also removes the leftover template content: the Framer promo video pop-up, the broken tool logos, the hidden carousel, and the "Takeover-Labs.com" credit.
