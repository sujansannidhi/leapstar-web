# Leapstar design system

## 1. Direction

**Design read:** an event-first nonprofit site for DFW parents and students, in the language of a Saturday conference pass and a poster wall, so that a parent finds the next session and signs up.

**Drawn from Leapstar's own world.** None of these are generic motifs:
- **The open star.** The logo star is one stroke with three breaks in it. The breaks are the "leap", and they set the line language of the whole site. Connectors, dividers and the How it works line are drawn as strokes with gaps, never as solid hairlines.
- **The Saturday pass.** Speakers and students wear name badges in the Caddo Suite. Each event is a **poster with a tear-off pass stub** (perforated edge, date, time, room, Sign up), like a conference ticket.
- **The poster wall.** The deck already speaks in tall Oswald names ("David Shilson") over a "Topics:" bar in navy. Event posters keep that template so the same 4:5 artwork works on Instagram.
- **The welcome screen.** The deck's photos show a "Welcome!" slide on the room's TV. The "Next session" ticker borrows that: a small live screen card pinned to the hero.
- **The group photo.** Every session ends with everyone in one row. That wide, uncropped crowd shot is the hero image genre, not a staged close-up.

**Style lineage:** Swiss event poster (condensed grotesque, big numerals, strict grid) crossed with conference wayfinding (badges, passes, room signs). Light and airy by default, with navy "auditorium" bands for drama.

**Signature moments:** (1) the star draws itself as an open stroke and leaps into the header; (2) the event poster with its tear-off pass stub, which tilts toward the cursor; (3) gapped strokes that draw between steps as you scroll.

## 2. Color

| Token | Hex | Role |
|---|---|---|
| `navy-900` | `#102D4D` | Text, dark bands, footer, wordmark |
| `star-blue` | `#3D71AD` | Logo star, links on white, focus ring on light |
| `blue-600` | `#1C78CC` | Primary button fill, key highlights |
| `blue-500` | `#3175B9` | Primary hover, secondary accents |
| `blue-700` | `#155E9F` | Pressed primary; links on `sky-50`/`sky-100` |
| `teal-400` | `#11B8CA` | Accent on navy only (text, strokes, focus ring on dark) |
| `teal-700` | `#0B6F7C` | Teal as text on light (pathway tags) |
| `green-500` | `#20B985` | Status dot; accent on navy |
| `green-700` | `#0E7A57` | "Enrolling now" text on light |
| `ink-muted` | `#4A6280` | Secondary text on light |
| `sky-50` | `#F5F8FC` | Page background |
| `sky-100` | `#E7EFF8` | Cards, alternating bands |
| `sky-200` | `#D3E1F1` | Borders, perforations, dividers |
| `white` | `#FFFFFF` | Surfaces |

`blue-700`, `teal-700`, `green-700`, `ink-muted` and `sky-200` are derived, not brand colors. They exist only to make teal, green and blue legible as text on light backgrounds.

**Measured contrast (WCAG):** navy/white 13.96 · navy/sky-100 12.03 · star-blue/white 5.04 · star-blue/sky-50 4.73 · white/blue-600 4.56 · white/blue-500 4.80 · blue-700/white 6.70 · green-700/white 5.33 · green-700/sky-100 4.59 · teal-700/white 5.87 · ink-muted/sky-100 5.40 · teal-400/navy 5.80 · green-500/navy 5.54.
**Fails, never use for text:** teal-400 or green-500 on any light surface (2.4–2.5); blue-600 text on sky-50 (4.28, so use blue-700); star-blue on navy (2.77, so the focus ring on dark is teal-400).

**Rules:** one action blue per view. Teal and green are accents only (dots, strokes, small tags), never large fills. Gradients only as a faint navy-to-blue light inside dark bands; never on text. No purple anywhere.

## 3. Type

- **Display: Oswald** 500/600/700. Names, headlines, numbers, posters. Tight leading. May go uppercase on posters and passes only.
- **Body/UI: Poppins** 400/500/600. Everything people read in sentences.

| Style | Font | Size (fluid) | Line height | Tracking |
|---|---|---|---|---|
| `display-xl` | Oswald 700 | clamp(56px, 9.2vw, 156px) | 0.9 | -0.01em |
| `display-l` | Oswald 700 | clamp(44px, 6vw, 96px) | 0.95 | -0.005em |
| `h1` | Oswald 600 | clamp(40px, 4.6vw, 72px) | 1.0 | 0 |
| `h2` | Oswald 600 | clamp(32px, 3.4vw, 52px) | 1.05 | 0 |
| `h3` | Oswald 500 | clamp(24px, 2vw, 30px) | 1.15 | 0.005em |
| `h4` | Poppins 600 | 19px | 1.35 | 0 |
| `body-l` | Poppins 400 | clamp(17px, 1.3vw, 20px) | 1.6 | 0 |
| `body` | Poppins 400 | 16–17px | 1.65 | 0 |
| `small` | Poppins 400 | 14.5px | 1.55 | 0 |
| `label` | Oswald 500 | 13–14px uppercase | 1.2 | 0.14em |
| `stat` | Oswald 700 | clamp(72px, 10vw, 168px) | 0.85 | -0.02em |

Measure: body copy 60–70ch max. `label` (tracked uppercase) appears only on posters, passes and the stats band. It does not go above every heading.

## 4. Space, grid, radius, elevation

- **Spacing (4-based):** 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 176.
- **Section rhythm:** vertical padding clamp(96px, 11vw, 176px). One idea per screen.
- **Grid:** 12 columns, max content width 1360px, gutter 24px (mobile 16px), page margin clamp(20px, 5vw, 72px).
- **Radii vary by hierarchy:** `r-xs` 4px (poster artwork, photo frames: posters are paper) · `r-sm` 8px (inputs, small tags) · `r-md` 12px (buttons, the deck's topic bar) · `r-lg` 20px (pass stubs, panels, cards) · `r-full` (status chips, headshots, segmented control).
- **Elevation (navy-tinted, never grey):**
  - `shadow-sm` `0 1px 2px rgb(16 45 77 / .08)`
  - `shadow-md` `0 10px 28px -10px rgb(16 45 77 / .22)`
  - `shadow-lift` `0 28px 56px -20px rgb(16 45 77 / .34)` (poster hover)

## 5. Motion tokens

| Token | Value | Use |
|---|---|---|
| `ease-out` | `cubic-bezier(.16, 1, .3, 1)` (expo out) | Reveals, hero, pass tear |
| `ease-ui` | `cubic-bezier(.25, 1, .5, 1)` (quart out) | Hover, press, panels |
| `ease-in-out` | `cubic-bezier(.65, 0, .35, 1)` | Page wipe, pinned scrub |
| `dur-press` | 120ms | Button press scale .97 |
| `dur-hover` | 200ms | Hover color, fill sweep |
| `dur-ui` | 320ms | Panels, chips, menus |
| `dur-reveal` | 560ms | Section reveal (opacity + 24px rise), stagger 70ms |
| `dur-hero` | 1100ms | Headline line unmask, star intro (under 1.2s total) |

**What moves:** hero headline lines, star intro, poster tilt, counters, pathway deal-in, marquee, field-trip track, the gapped How it works stroke, magnetic primary buttons, page wipe.
**What never moves:** the event date, venue, status chip and Sign up button. They render visible at first paint with no reveal. Form fields, body copy blocks after first reveal, navigation labels.
**Only `transform` and `opacity`** (plus SVG `stroke-dashoffset`). Never `transition: all`.
**Reduced motion:** no Lenis, no pins, no marquee movement, no parallax, no cursor effects, no intro. Simple 200ms opacity fades remain. Counters show final values.

## 6. Components and states

**Buttons** (height 52px desktop / 48px mobile, min target 44px, `r-md`, Poppins 600 16px):
- `primary`: blue-600 fill, white text. Hover: blue-500 fill sweeps in from the left (a transform on a pseudo-layer) plus magnetic pull of up to 6px on desktop. Active: scale .97, blue-700. Focus: 3px star-blue ring with a 2px offset. Disabled: sky-200 fill, ink-muted text. Loading: label swaps to "Sending…" with a spinner; width locked.
- `secondary`: white fill, navy text, 1.5px navy border. Hover: navy fill sweep, white text.
- `ghost` / text link: star-blue (blue-700 on sky surfaces), underline offset 4px, thickness grows on hover.
- `on-dark`: white fill, navy text. Focus ring teal-400.
- **One primary per section.**

**Status chip** (`r-full`, 13px Poppins 600, dot + label):
- Enrolling now: green-700 text, `#E3F6EF` bg, green-500 dot that pulses once on load
- Invitation only: navy text, sky-100 bg, star-blue dot
- Closed: ink-muted text, `#EDF1F6` bg, hollow dot
- Past: ink-muted text, no bg, used in the archive only
Status is computed from dates and an `access` field, never typed by hand.

**Pathway tag:** teal-700 text, `#E2F6F8` bg, `r-sm`, 13px.

**Event poster card ("Saturday pass"):** left is a 4:5 poster (`r-xs`): Oswald speaker name(s), navy topic bar, date strip. Right (or below on mobile) is the pass stub (`r-lg`, white, perforated edge as a dotted `sky-200` divider with half-circle notches): status chip, title, day/date/time, venue, grades, 2–3 sentences, full-width **Sign up** and an "Add to calendar" text link. Speaker layouts: 1 is a large headshot; 2 is two equal headshots side by side (stacked on phones); 3+ shows a "Panel" label and a row of round headshots. Hover (desktop): 3D tilt up to 4°, lift to `shadow-lift`. **Empty state:** the stub reads "Next session announced soon", with an email field and a Get notified button.

**Speaker card:** round headshot on a sky-100 square (from the deck), Oswald name, Poppins title and organization, and a topic tag (sky-100 with a 3px star-blue left rule and a tracked "TOPIC" label). It is never a solid navy bar, which reads as a button.

**Stat:** Oswald `stat` numeral, Poppins label, "as of [Month Year]" caption. Pulled from `src/data/stats.ts`.

**Forms:** visible labels above fields (never placeholder-only), 52px fields, `r-sm`, 1.5px sky-200 border, navy text. Focus: star-blue border plus ring. Error: message under the field, `#B42318` text, with an icon and text (never color alone). Parent/Student uses a segmented control (`r-full`, a radio group underneath).

**Get notified:** one form per page, in the footer (`#notify`). Header and hero buttons jump to it. The homepage's empty state is the only other place it appears.

**Nav:** transparent over the hero; after 80px becomes a frosted white/80% bar with 12px blur and a sky-200 bottom border; hides on scroll down and shows on scroll up. Primary "Get notified" button. On mobile, a full-screen navy sheet with big Oswald links.

**Icons:** Phosphor (regular, 20–24px), sparingly, only where an icon carries meaning (calendar, map pin, pause). No icon tiles.

## 7. Photography

Real Leapstar photos only, with signed media consent. Preferred: wide, uncropped group shots and speaker-at-the-front moments in the room. Treatment: natural color, no duotone, a slight navy scrim (0 to 55%) only where type sits on the photo. Speaker headshots are round on a sky-100 square, as in the deck. Placeholders are sky-100 blocks with a dashed sky-200 border and the `[PHOTO: …]` description in the box.

## 8. NEVER list

- Purple, purple-to-blue gradients, gradient text, glows, gradient blobs
- Emoji icons, icon tiles, three-icon-card rows, 3×2 bentos, Lucide by reflex
- Stock or AI-generated students; invented stats, quotes, logos or programs
- "Open enrollment" on an invitation-only event; past events shown as upcoming
- More than one primary button per section; "Get started" or "Learn more" as button text
- Tracked uppercase eyebrow above every heading; a colored or italic accent word in headlines
- One radius on everything; grey shadows; `transition: all`; `outline: none` with no replacement
- Fade-up on every section as the only motion; hover-only content; scroll-jacking on mobile
- Half-height hero, cramped spacing, walls of identical cards
- Em dashes as a copy flourish; "unlock your potential", "transformative", "empower", "journey", "world-class", "cutting-edge"
