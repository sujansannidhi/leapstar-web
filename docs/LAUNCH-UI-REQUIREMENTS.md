---
title: "Leapstar website: UI requirements for the December 12 launch"
subtitle: "What has to be done to the front end so the public site can go live. No backend work."
date: "Draft for review, December 2026"
---

# 1. The goal

The public Leapstar website is live by **Saturday, December 12, 2026**, the day of the next mentorship session.

This release is **UI only**. No database, no sign-in, no server. Everything in this document can be done in the front-end code that already exists.

- Code: `https://github.com/sujansannidhi/leapstar-web`
- Run it: `npm install`, then `npm run dev`
- Design rules: `DESIGN.md`. Missing content: `CONTENT-NEEDED.md`.
- Later phases (accounts and everything that needs a server) are covered separately in `docs/BACKEND-HANDOFF.md`.

# 2. What goes live

| Page | Address | State today |
|---|---|---|
| Home | `/` | Built |
| Upcoming sessions | `/events` | Built |
| Past sessions archive | `/events/archive` | Built |
| One session | `/events/[id]` | Built; sign-up form needs requirement 3.2 |
| Speakers and bio pages | `/speakers`, `/speakers/[id]` | Built |
| Nine pathways | `/pathways` | Built; descriptions are filler |
| About (team and board) | `/about` | Built; board and bios to confirm |
| Speak with us, Volunteer, Contact | `/speak`, `/join`, `/contact` | Built; forms need requirement 3.2 |
| FAQ | `/faq` | Built; some answers missing |
| Legal pages | `/privacy`, `/childrens-privacy`, `/terms`, `/cookies`, `/acceptable-use` | Drafts; see 3.5 |

# 3. Requirements

## 3.1 Show only what is in this release

Every link a visitor can reach must lead to a finished page.

- Remove the header and footer links to pages that are not part of this release, and the "Sign in" button in the header and mobile menu. The links are listed in `src/data/site.ts`; the header is `src/components/layout/SiteHeader.tsx`.
- Remove home page sections that point to those pages (`src/app/page.tsx`). Sections are switched by `src/data/flags.ts`.
- Pages that are not in this release must return "not found" on the live site, not a preview. This includes the admin preview screen, which has no login.
- Remove wording on public pages that tells visitors to sign in or open a dashboard (session pages, speaker bio pages, FAQ).

**Done when:** clicking every link in the header, footer, mobile menu and page bodies never lands on an unfinished page or a "preview" notice.

## 3.2 Forms must not pretend to send

Five forms currently show a success message without sending anything: session sign-up, "Get notified", Speak with us, Volunteer, Contact.

With no backend in this release, each form needs one of these, chosen by Leapstar:

| Option | What the visitor sees | Work |
|---|---|---|
| A. Email link | A button that opens an email to `info@theleapstar.com` with the subject filled in | Smallest |
| B. Hosted form | The button opens a form Leapstar already uses (for example a Google Form) | Small; Leapstar supplies the links |
| C. Hide the form | Only the email address and phone number are shown | Smallest |

**Done when:** no form on the live site shows "sent" unless the message really reached Leapstar.

**Decision needed from Leapstar:** which option, per form. Session sign-up for December 12 matters most.

## 3.3 Brand and colors

- White and blue only, as defined in `DESIGN.md` and `src/app/globals.css`: navy `#102D4D`, star blue `#3D71AD`, action blue `#1C78CC`. Teal appears only on navy backgrounds.
- The same colors, fonts (Oswald headings, Poppins body), buttons and card styles on every page. No page may introduce its own colors.
- The logo with the "Building Great Mindsets" tagline in the header, footer and on every flyer.
- If the updated logo file arrives, it replaces the files in `public/brand/`.

**Done when:** a side-by-side look at every page in section 2 shows one consistent system.

## 3.4 Content

Nothing invented goes live. Each item below is either supplied by Leapstar or the element is hidden for launch.

| Item | Where | If not supplied by launch |
|---|---|---|
| Descriptions for the nine pathways | `src/data/pathways.ts` | Show the names only |
| Final board list | `src/data/people.ts` | Hide the board section |
| Team bios and new headshots | `src/data/people.ts` | Show names and titles only |
| Missing FAQ answers (cost, safety, whether parents can stay) | `src/data/faq.ts` | Hide those questions |
| Speaker bios still marked incomplete | `src/data/speakerProfiles.ts` | Show what is confirmed |
| Written permission for each speaker photo and each organization logo | `src/data/speakers.ts`, `src/data/programs.ts` | Switch that photo or logo off |
| Instagram address | `src/data/site.ts` | Leave it out |
| The session after December 12 | `src/data/events.ts` | The site shows the latest past session |

No photos of students appear anywhere. All "TODO" and "answer needed" markers must be gone from what visitors see.

**Done when:** searching the built site for "TODO" and "answer needed" finds nothing visible.

## 3.5 Legal pages

The five legal pages are drafts written for Leapstar's attorney and each carries a draft notice.

**Decision needed from Leapstar:** publish the attorney's final text, or go live with the pages clearly marked as under review. Parts that describe accounts and recordings do not apply to this release and should be removed or held back until those features exist.

## 3.6 The December 12 session

- The home page badge, the flyer and the session page show the December 12 session with the correct date, time, venue and grades.
- After the session ends, the site moves it to the archive by itself. Confirm the home page still looks right with no upcoming session.

## 3.7 Phones, tablets and desktops

- Check every page in section 2 at 390, 768, 1024 and 1440 pixels wide.
- No sideways scrolling, no cut-off text, no overlapping elements.
- The home page animation runs on desktop only; phones get the still version. Confirm both.
- Check in Safari on iPhone, Chrome on Android, and Chrome, Safari and Edge on desktop.

## 3.8 Accessibility

- Every page can be used with the keyboard alone, with a visible focus outline.
- Text contrast meets WCAG 2.2 AA.
- Every image has a text description; decorative images are marked as such.
- Animations stop for visitors who have asked their device to reduce motion.

## 3.9 Speed

- Images are sized and compressed; none is larger than it is shown.
- Target a Lighthouse performance score of 90 or more on the home page on mobile.

## 3.10 Search engines and sharing

- Each page has its own title and description.
- A share image appears when a link is pasted into messages or social media.
- `robots.txt` and the sitemap list only the pages in section 2.
- Old site addresses redirect to the new ones: `/privacy-policy`, `/terms-of-service`, `/cookie-policy`, `/acceptable-use`, `/student`, `/parent`, `/coach`, `/volunteer`, `/blogs`.

## 3.11 Build checks

- `npm run build` and `npm run lint` pass with no errors.
- No errors in the browser console on any page in section 2.

# 4. Out of scope for this release

Anything that needs a server or a sign-in. Those are described in `docs/BACKEND-HANDOFF.md` and come after launch.

# 5. Suggested order for the week

| Day | Work |
|---|---|
| Mon Dec 7 | 3.1: trim navigation and switch off pages not in the release. Leapstar answers the decisions in 3.2 and 3.5. |
| Tue Dec 8 | 3.2: forms. 3.4: content in, or elements hidden. |
| Wed Dec 9 | 3.3 and 3.7: brand consistency and phone, tablet, desktop checks. |
| Thu Dec 10 | 3.8 to 3.11: accessibility, speed, search, redirects, build. |
| Fri Dec 11 | Leapstar reviews on a private preview link. Fixes. Go-live approval. |
| Sat Dec 12 | Live before the session. |

# 6. Decisions and items needed from Leapstar

1. Which form option (3.2) for each form.
2. Legal pages: final text or marked as under review (3.5).
3. The content in 3.4, or agreement to hide it.
4. The updated logo file, if it is ready.
5. Who approves go-live and who owns the hosting account and the `theleapstar.com` domain settings.

# 7. Launch checklist

- [ ] Every link leads to a finished page.
- [ ] No sign-in button, no preview notices, no admin screen on the live site.
- [ ] No form claims to send without sending.
- [ ] No visible "TODO" or "answer needed".
- [ ] No student photos.
- [ ] December 12 session details are correct.
- [ ] Checked at four widths and in five browsers.
- [ ] Build and lint pass.
- [ ] Old addresses redirect.
- [ ] Leapstar has approved go-live.
