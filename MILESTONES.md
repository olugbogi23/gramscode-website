# gramscode homepage plan

## Scope

This plan changes **only the existing homepage**: `agencygtm.framer.website/index.html` and the Framer scripts it loads. There is no new website and no new design direction. Other pages are left alone.

## How changes are made

- Each milestone gets its own branch from `main`, created before any building starts.
- All work, including changes you ask for, happens on that branch.
- Nothing is merged into `main` until you approve it. Merging to `main` publishes the website.
- The homepage is a Framer export: its scripts redraw the page after it loads, so each change is made in both the HTML and the matching script, then checked in a browser.

## Already done (on `main`)

- gramscode logo and name in place of AgencyGTM.
- Template testimonials, team and founder ("Marcus Webb") hidden.
- Publishing fixed so images load from the right addresses.

## Milestones

Listed in recommended order. Booking comes first because it is broken today.

### H1: Make booking work
**Branch:** `homepage/h1-booking`

Every "Book a Call" and "Get Started" button leads to the calendar section, which shows Framer's placeholder calendar (`cal.com/framer-placeholder`). Visitors cannot book.

- [x] Replace the placeholder with your calendar.
- [x] Check every booking button on the page reaches it.

**Needed from you:** your booking link (Cal.com, Calendly or similar).

### H2: Add the VSL video section
**Branch:** `homepage/h2-video`

The hero's "Watch Process" button currently leads nowhere.

- [ ] Add a video section directly below the hero: heading, one line of text, a 16:9 player and a "Book a Call" button.
- [ ] Point "Watch Process" at it (renamed "Watch how it works").
- [ ] The video loads only when pressed, so the page stays fast. Works with YouTube, Vimeo, Loom or an MP4.
- [ ] Until the video exists, show a "Video coming soon" cover. Do not merge with the cover still in place.

Draft text: **See how we'd build your pipeline.** In about 3 minutes: why most outbound stalls, what we fix first, and what working with us looks like.

**Needed from you:** the video link or file, and optionally a cover image.

### H3: Hero and copy fixes
**Branch:** `homepage/h3-copy`

- [ ] Hero pill "For B2B Brands" and closing heading "For B2B SaaS Brands": align them to your audience.
- [ ] The browser tab title switches to the old template wording ("B2B Outbound Infrastructure for GTM Agencies") after the page loads. Fix it to the gramscode title.
- [ ] Confirm or change "Go live in under 3 weeks" in the process section.
- [ ] Confirm the FAQ answers, especially "results within 30 to 45 days".

**Needed from you:** your audience (UK agencies, or B2B companies generally), and whether the two claims above are accurate.

### H4: Founder section
**Branch:** `homepage/h4-founder`

The founder and team section is hidden because it showed template people.

- [ ] Bring it back with your real name, role, bio and photo.
- [ ] Show only real team members, or none.

**Needed from you:** name, role, 2 to 3 sentence bio, photo, and real figures for "years of experience" and "pipeline generated" (or remove them).

### H5: Proof (case studies and testimonials)
**Branch:** `homepage/h5-proof`

- [ ] The Case Studies section shows template results: "214% Qualified Pipeline Growth", "2.7x Increase in Reply Rates", "14 Days To First Qualified Meeting", "12 Qualified Conversations in Month 1". Hide it until there are real results.
- [ ] Bring back the testimonial section only with real, approved quotes. One quote from a prospect is awaiting permission (kept off GitHub because this repository is public).
- [ ] Never reuse the template portraits next to real names or companies.

**Needed from you:** real results and client permission, or "none yet".

### H6: Links and footer
**Branch:** `homepage/h6-links`

- [ ] LinkedIn, X and Instagram icons go to those sites' home pages, not your profiles.
- [ ] Footer Telegram icon: keep with your link, or remove.
- [ ] Footer text links to "Takeover-Labs.com", the template maker's site. Remove it.

**Needed from you:** your profile links.

### H7: Cleanup and final check
**Branch:** `homepage/h7-cleanup`

- [ ] Delete the hidden template text from the page source and scripts. It is hidden now but still readable in the source.
- [ ] Fix the tool logos that try to load from a dead address (`logo.clearbit.com`) by serving copies locally.
- [ ] Full check on desktop and phone: every button, link and image.

## Photos (Cloudflare)

Photos for the homepage (founder, client logos, video cover) are stored on Cloudflare and linked from the page.

- [ ] Create a Cloudflare R2 bucket and connect a subdomain, for example `media.[yourdomain]`. Needs access to your Cloudflare account.
- [ ] Upload photos there; the homepage links to their addresses.

Needed before H2 (cover image) and H4 (founder photo).

## Status

| Milestone | Branch | Status | Waiting on |
|---|---|---|---|
| Plan | `plan/homepage-refresh` | Awaiting your approval | Your review |
| H1 Booking | `homepage/h1-booking` | Done, live 24 December 2026 | — |
| H2 Video | `homepage/h2-video` | Not started | Video (cover can go in first) |
| H3 Copy | `homepage/h3-copy` | Not started | Audience and claims |
| H4 Founder | `homepage/h4-founder` | Not started | Bio and photo |
| H5 Proof | `homepage/h5-proof` | Not started | Real results |
| H6 Links | `homepage/h6-links` | Not started | Profile links |
| H7 Cleanup | `homepage/h7-cleanup` | Not started | H1 to H6 |
