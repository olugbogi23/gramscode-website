# Template measurements

Every size below was read from the live reference template, https://agencygtm.framer.website/, in Chrome on 25 December 2026 at 1920, 1440, 1024 and 390px wide. The "Ours" columns are the IngestLead homepage, measured the same way after the corrections. Sizes are in pixels.

## The rules behind the template

| | Desktop (1200 and up) | Tablet (810 to 1199) | Phone (under 810) | Our token |
|---|---|---|---|---|
| Content column | 1200, centred | full width less padding | full width less padding | `--page` |
| Side padding, at least | 40 | 40 | 16 | `--gutter`, `--edge` |
| Section padding, top and bottom | 72 | 72 | 48 | `--section-y` |
| Larger sections (Problem, Process, Team) | 100 | 72 | 48 | `--section-y-lg` |
| Heading to content | 56 | 48 | 32 | `--head-gap` |
| Heading to content (point cards, calculator, comparison) | 48 | 48 | 32 | `--head-gap-sm` |
| Gradient frame | 8 thick, 8 corner | same | same | `--frame` |

Body sizes are fixed. At 1920 the template's body is identical to 1440, with more empty space either side. It does not stretch or scale its text.

## Type

| Role | Desktop | Tablet | Phone | Weight | Line height | Token |
|---|---|---|---|---|---|---|
| Section heading | 48 | 44 | 28 | 500, -0.03em | 1.2 | `text-h2` |
| Panel and case-study title | 32 | 24 | 18 | 500 | 1.2 | `text-h3` |
| Card title, step title, quote | 22.4 | 20 | 18 | 500 | 1.3 | `text-h4` |
| Small card title | 18 | 18 | 16 | 500 | 1.3 | `text-h5` |
| Section intro, step text, FAQ question | 18 | 18 | 16 | 400 | 1.5 | `text-lead` |
| Body, tabs, eyebrow label | 16 | 16 | 16 | 400 | 1.5 | `text-body` |
| Button, form label | 14.4 | 14.4 | 14.4 | 400 to 500 | 1.2 to 1.4 | `text-label` |
| Card label, tag, caption under a figure | 14 | 14 | 14 | 500 | 1.2 | `text-small` |
| Form hint, tiny label | 12 | 12 | 12 | 400 | 1.4 | `text-caption` |

## Section sizes on desktop

Heights depend on the words inside, so they differ where our copy is longer or shorter. "Ours before" is at 1536 wide, the owner's screen.

| Template section | Template: width x height | Padding | Content width | Our section | Ours before | Ours now | Our content width, before and now |
|---|---|---|---|---|---|---|---|
| Problems (final view) | full x 900 | 100 40 | 1200 | Problem | 812 | 814 | 1350, 1200 |
| System | full x 965 | 72 40 | 1200 | How It Works | 891 | 965 | 1350, 1200 |
| Case Studies (two cards) | full x 1311 | 72 40 | 1200 | Case Studies (one card) | 734 | 706 | 1350, 1200 |
| Agency POV | full x 638 | 72 40 | 1052 (3 x 340) | Point of View | 589 | 662 | 1350, 1052 |
| ROI Calculator | full x 777 | 72 40 | 1000 | Pipeline calculator | 950 | 956 | 1350, 1000 |
| Testimonials | full x 1100 | 72 40 | 1200, quote card 784 | Proof (one quote) | 602 | 610 | 1350, 784 |
| Comparison | full x 838 | 72 40 | 768 | Why Us | 724 | 886 | 1350, 768 |
| Process (pinned view) | full x 810 | 100 40 0 | 1200 | Process | 769 | 789 | 1350, 1200 |
| Tech Stack | full x 731 | 72 40 | 1200 | Tech Stack | 514 | 577 | 1229, 1200 |
| Team | full x 1006 | 100 40 | 1200 | Founder | 735 | 659 | 1350, 1200 |
| FAQ (five questions) | full x 714 | 72 40 27 | 900 | FAQ (seven questions) | 768 | 853 | 1350, 900 |
| Hero | full x 920 | 16 16 24 | 1200 | Hero | not changed | not changed | set by the owner |
| Client Logos | full x 667 | 100 40 | 1200 | none | | | |
| none | | | | Services | 912 | 898 | 1350, 1200 |
| Calendar | full x 981 | 72 40 | 1360 card, 800 inside | none | | | |
| Footer | full x 782 | 24 | 1392 card, 1200 inside | none | | | |

## Inside each section

| Part | Template | Ours |
|---|---|---|
| Heading block | 490 wide (System, Case Studies, Testimonials, Comparison, FAQ), 550 Tech Stack, 600 Process, 800 POV and calculator. 16 between label and heading | 490, 600 or 800 through the `width` prop on `SectionHeading`. Process uses 800 and Case Studies 600 so each stays on one line |
| Eyebrow label | 16 text, padding 2 4, 1 gradient border, corner 4 | Same |
| Problem cards | 4 x 285, gap 20, padding 24 20, corner 10, title to illustration 24 | Same |
| Problem contact rows | 72 high, padding 16, gap 8, avatar 40 | Same |
| System tabs | 294 x 54, gap 8, border 5 6, inner padding 10 16 | Same |
| System panel | 1200 x 534, padding 32, gap 32, corner 12, 16 below the tabs | Same |
| System text and picture | 608 text, 496 x 470 picture, corner 10, example card 356 wide with 24 padding | Same |
| Case card | 1200 wide, frame 12, inner 1176 x 386, 480 picture and 696 text, padding 32 | 1176 x 379, same split |
| Case facts | 28 figure, 14 label. Footer strip padding 20 40 | Same. Footer strip padding 20 32, so its link lines up with the text above |
| POV cards | 340 x 285, gap 16, frame 8, padding 32 24, icon 48 | 340 x 309 (our text runs one line longer) |
| Calculator | 1000 x 438, frame 8, padding 24, columns 443 with a 48 gap | 1000 wide, taller because ours asks for the visitor's own rates |
| Calculator field | label 14.4, 8 gap, input 46 high, 8 gap, hint 12 | Same |
| Quote card | 784 wide, padding 32, corner 10, quote 22.4, quote mark above, portrait on a turning gradient glow at the right | Same size and layout, plus the gradient frame |
| Comparison columns | 376 each, gap 16, frame 8, header 51 high, list padding 32 24, items 16 apart, icon 20 | Same |
| Section button | 50 high (42 plus an 8 gradient edge), padding 12 16, 40 below the comparison | Same, `size="md"` on `Button` |
| Process cards | 384 wide, gap 24, picture 231 high, 32 number badge, 24 above and below it | Same |
| Tech Stack tiles | 100 square (72 on phones), gap 24, rows 132 high with no gap between them | Same |
| Founder | 700 text on the left, 468 x 442 framed photo on the right, name tag bottom left | Same |
| FAQ | 900 wide, rows 75 high, padding 24 16, 4 between rows, open row white | Same |

## Card finish

- Every white card has a 1px `#dde0e8` line inside its edge. Small cards on a gradient also have a `0 8px 13px rgba(0, 0, 0, .1)` shadow.
- Framed cards (point cards, calculator, our comparison column, active tab, process pictures, portrait) use `linear-gradient(255deg, #f5c240, #cbdcec 64.8%, #1374ff)`, 8 thick with 8 corners.
- The panel behind the example cards is `radial-gradient(135% 142% at 73% -21%, #f5c240, #cbdcec 48.4%, #1374ff)`.

## Motion

Springs are written as bounce / duration. vh means one screen height.

| Element | On the template | Ours |
|---|---|---|
| Label, then heading | 30 up and fade in, .2 / 1.5s, heading .15s after the label | Same |
| Point cards | 50 up, .1 / .8s, .1s wait, all three together | Same |
| Comparison | 50 up, .1 / .8s, second column .1s later | Same |
| Case cards | 50 up, .1 / .8s, each as it arrives | Same |
| FAQ rows | 30 up, .2 / 1.5s, each as it arrives. First answer open | Same |
| Calculator, tabs panel, logo rows | No entrance | Same |
| Tab change | The new example card fades in and unsquashes over .8s. Tabs never change on their own | Same |
| Button hover | .4s. Background `#030817`, blurred gradient glow at 50% behind. The arrow does not move | Same |
| Case card hover | .4s. Grey frame becomes the gradient, link turns indigo | Same |
| Tab hover | Turns white | Same |
| Point, comparison, calculator, FAQ, problem cards | No hover effect | Same |
| Problem, desktop | Pinned for 3.3vh. Words rise one by one, .1vh each. At 1.2vh the headline swaps. The glow flips up from 1.2 to 1.7vh. "clarity" sharpens at 1.7vh. Cards rise from 1.7vh, .15vh each | Same |
| Process, desktop | Pinned. The line fills with the scroll, and steps 2 and 3 rise 50 as it reaches them | Same |

## Template content, and where ours stands

| Template content | Ours |
|---|---|
| Hero, Problems, System, POV, Calculator, Comparison, Process, Tech Stack, FAQ | All present, in our own words |
| Client logo grid with testimonial pop-ups | Left out. We have no approved client logos |
| Stats strip (meetings booked, reply rate, brands) | Left out. We have no confirmed numbers |
| Two case studies with result figures, "View All" button | One case study, Integrated Retail, with no result figures |
| Four video testimonials, a quote slider, stat cards | One approved quote, from Talia |
| Founder plus four team portraits, years and pipeline figures | Founder only, no figures |
| Services | Not in the template. Ours uses the System panel's measurements |
| Calendar: "Stop guessing your market" with an embedded booking calendar | Not built |
| Footer: about text, menu, legal links, social links, large wordmark | Not built. The page ends at the FAQ |

## Where ours differs on purpose

- **Hero and navigation** keep the sizes the owner chose (3% either side, text left, video right).
- **Tech Stack** sits 24 below the hero, not 72, because the owner asked for it close to the hero.
- **Form hints** are darker than the template's grey, which is too faint to read comfortably on white.
- **Labels** in the calculator use sentence case. The template uses capitals.
- **Problem** keeps a one-line introduction under the headline. The template has none.
- **Problem on phones and tablets** plays one short entrance. The template pins the section there too and slides the cards sideways.
- **Quote card** has the gradient frame of the point cards, and company initials where the template shows a cut-out portrait.
- **How It Works** keeps its tabs on tablets and phones. The template stacks all four steps there.
