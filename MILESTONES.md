# gramscode homepage plan

## Scope

Rebuild **the homepage only** (`agencygtm.framer.website/index.html`), one section at a time, following the structure of the reference you chose (pipeline.tech). The wording is gramscode's own, not copied. Other pages (About, Blogs, Case Studies and the rest) stay as they are.

## Approach

- The Framer homepage is replaced with a plain, hand-built page. Framer deletes or redraws anything that changes its layout, so restructuring inside it is not possible.
- No Framer scroll animations. Sections appear as they are.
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

### S1: Navigation and hero with video
**Branch:** `homepage/s1-hero`

Two columns, like the reference:

- **Left:** a small label, the headline, one supporting line with the key phrase in bold, a "Book a strategy call" button, and a short line under the button.
- **Right:** the video (VSL) player with a play button. It loads only when pressed. Shows a "Video coming soon" cover until the video exists.
- **Navigation:** logo on the left, page links in the middle, "Book a Call" on the right. A menu button on phones.
- "Book a strategy call" and "Book a Call" open your Cal.com booking page.
- The reference shows client photos, star ratings and "$270M pipeline generated". gramscode has no approved figures yet, so that line is honest text instead, replaced when real proof exists.

**Needed from you:** the video link (cover shows until then).

### S2: Tool logo strip
The tools gramscode works with (Clay, Apollo, Smartlead and others).

### S3: The problem
What goes wrong with outbound today.

### S4: How it works
The step-by-step process.

### S5: Services
The ways to work with gramscode. **Needed from you:** which you offer, and whether to show prices.

### S6: Proof
Real results and approved testimonials only. **Needed from you:** results and client permission, or "none yet" (section left out).

### S7: Founder
**Needed from you:** name, role, short bio, photo.

### S8: FAQ
**Needed from you:** confirm answers such as timelines and pricing.

### S9: Booking
The Cal.com calendar embedded on the page, with a closing call to action.

### S10: Footer
Page links, your social profiles (**needed from you**), copyright. No template credit.

### Launch
Full desktop and phone check, then merge `homepage/rebuild` into `main` with your approval.

## Photos (Cloudflare)

Photos (founder, video cover, client logos) will be stored on Cloudflare R2 and linked from the page. Needs access to your Cloudflare account; required by S6 and S7.

## Replaced

- `homepage/h2-video`: the video section below the Framer hero. Replaced by S1, which puts the video in the hero. Not merged.
- The old H3 to H7 steps (copy fixes, founder, proof, links, cleanup) are covered by the sections above. The rebuild also removes the leftover template content: the Framer promo video pop-up, the broken tool logos, the hidden carousel, and the "Takeover-Labs.com" credit.

## Status

| Section | Branch | Status |
|---|---|---|
| S1 Navigation and hero | `homepage/s1-hero` | In progress |
| S2 to S10 | one branch each | Not started |
| Launch | `homepage/rebuild` into `main` | Not started |
