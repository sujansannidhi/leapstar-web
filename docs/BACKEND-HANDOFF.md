---
title: "Leapstar website: product overview and backend handoff"
subtitle: "Part A: what the website is and does. Part B: what has to be connected behind it, and in what order."
date: "December 5, 2026"
---

# How to use this document

**Part A (sections 1 to 4)** describes the website as a product: every feature, who it is for, and what changed after the December 2026 review meeting. Read it to understand what you are being handed.

**Part B (sections 5 to 16)** is the backend work: what exists in code, the services to connect, the data model, each feature's server requirements with a test for "done", security rules, sprints, and a launch checklist.

**The one-sentence status:** the front end is finished and works on screen, but nothing behind it is real yet. Forms, sign-in, the dashboard, the Students directory and the admin screen all save to the visitor's own browser and send nothing anywhere.

---

# PART A: THE WEBSITE

# 1. What Leapstar is and who the site serves

Leapstar is a student mentorship organization in Frisco, Texas, started in December 2024. It puts students from grade 3 to college in a room with people who do real jobs: a police chief, a fire battalion chief, a NASA leader, founders, a pediatrician, a wealth manager. Its tagline is **Building Great Mindsets**.

The website serves five groups:

| Who | What they come for |
|---|---|
| **Parents and guardians** | What Leapstar is, whether it is right for their child's grade, the next session, how to get a spot, how their child's information and photos are handled |
| **Students** | The next session, who the speakers are, their own dashboard, recordings of sessions they attended, other students, volunteering |
| **Speakers and partner organizations** | How to speak or host, how they are presented, how to recommend books |
| **The Leapstar team (admins)** | Create sessions, review requests, mark attendance, upload recordings, manage what is public |
| **The wider community** | Proof that the program is real: who has spoken, which organizations have hosted |

Two dates drive the work: the **December 12, 2026 session** (Karthik Ravindran of Microsoft, at the MTX office) and the **January 9, 2027 relaunch**.

# 2. The features, one by one

## 2.1 Brand and tagline

- The logo is the Leapstar star with the wordmark beside it and **"Building Great Mindsets"** in small capitals directly under the wordmark, spread to the wordmark's width and sitting inside the height of the star. It appears this way in the header, footer, mobile menu, sign-in pages and on every session flyer. Code: `src/components/brand/Logo.tsx`.
- The home page headline is **"Building Great Mindsets"**.
- Colors are Leapstar's white and blue: navy `#102D4D`, star blue `#3D71AD`, action blue `#1C78CC`, with teal used only on navy. Headings are set in Oswald, body text in Poppins. The full system is in `DESIGN.md` and must not be changed by backend work.
- An updated logo file was mentioned in the meeting and has not arrived. When it does, it replaces three image files in `public/brand/`.

## 2.2 Home page (`/`)

Top to bottom:

1. **Hero.** The tagline, a one-paragraph description, and two buttons ("See the next session", "Get notified"). Beside it hangs **the next speaker's badge**: a Leapstar lanyard with a metal clip and a clear sleeve holding a printed card with the speaker's photo, their organization's logo, the session title, the speaker's name, and a tear-off stub with the date. It is deliberately not the full flyer. Everything on the badge is read from the next session, so it updates by itself when the next session changes.
   - **The badge turns into the poster.** On desktop, as the visitor scrolls, the badge unclips from the lanyard, turns over, grows, and lands exactly on the session's full flyer in the "upcoming sessions" section below. Scrolling back up reverses it.
   - On phones, and for visitors who have asked their device to reduce motion, the badge stays still in the hero and the flyer simply appears in the section below.
   - Code: `src/components/home/SpeakerBadge.tsx` (the badge), `src/components/home/BadgeToPoster.tsx` (the scroll animation), `src/components/play/PlayUpcoming.tsx` (the flyer it lands on, marked `data-poster-target`).
2. **Three numbers:** students reached, speakers, organizations.
3. **Upcoming sessions,** where the **full flyer** for the next session is shown at its normal size with the details and the sign-up link.
4. **Who students have met:** a moving wall of organization logos (MTX, NASA, iCode, Frisco Police, Frisco Fire, UBS, McDonald's, Microsoft and others) and a row of speaker faces that link to their bio pages.
5. **Library teaser.**
6. **Nine ways to grow:** an interactive ring of the nine pathways.
7. **Closing band** with one call to action.

There are **no photos of students** anywhere on the home page.

## 2.3 Mentorship sessions (`/events`, `/events/archive`, `/events/[id]`)

The meeting was clear that these are **mentorship sessions, not courses**. There are no "enrol" or "view course" buttons.

- **Upcoming sessions come first.** Each shows its flyer, date, time, venue, grades, and whether it is open for sign-up or by invitation.
- **Past sessions live in an archive** at `/events/archive`, split into "Mentorship sessions" and "Field trips and clubs". Past sessions **never show a date**, and every card has the same format.
- **One flyer template for every session.** It is modeled on the printed "Founder Talks: From Idea to Business" flyer: the logo with the tagline, a series line with a blue rule (for example "Founder Talks", "Public Service", "Inside UBS", "Field Trip"), a bold headline with a brush underline, a second line, the speaker's photo, and a "Meet your speaker" panel. Upcoming sessions add the date and place; past sessions use a shorter version without them. The flyer is drawn in code from three lines of text, so any session can have one without design work. Code: `src/components/events/SessionFlyer.tsx`.
- If an admin uploads a flyer image for an upcoming session, that image is shown instead. Past sessions always use the drawn flyer so the archive reads as one set.
- **Session detail page:** the flyer, the description, who is speaking, and a sign-up or invitation request form. For past sessions the form is replaced by a prompt for attendees to open the recording on their dashboard.
- **Sessions on record:** 16. Thirteen mentorship sessions (Das Nobel, Christyl Johnson, Abid Abedi, Dr. Arun Amaram, Kevin Haines, David Shilson, Rohan Kumar, Meridan Zerner, Saman Samii, Andy Kumar, Carlos Vaz, Asha and Vivek Kangralkar, and the upcoming Karthik Ravindran session) and three trips and club meet-ups (UT Austin STEM Day, the Book Reading Club meet-up, the AT&T Stadium tour).
- **Status is automatic.** "Enrolling now", "Invitation only", "Closed" and "Past" are worked out from the dates, so a session moves to the archive by itself after it ends.
- Each session has a calendar file visitors can add to their calendar.

## 2.4 Speakers (`/speakers`, `/speakers/[id]`)

- **One list, no categories,** newest first. 14 speakers. The next speaker carries a "Speaking next" tag.
- **A bio page for each speaker,** written so a student can scan it in ten seconds before writing their questions:
  - their name, role, organization and organization logo;
  - **"At a glance":** up to three short facts (what they do now, what they are known for, their path or education);
  - the full bio behind a "Read the full bio" control;
  - public links (their organization's page, their company site);
  - the session they spoke at.
- **Contact details are not public.** Each bio page has a locked panel explaining that students who attended the session can ask for the speaker's contact from their dashboard (see 2.13).
- **Permission switch per speaker.** If a speaker has not agreed to their photo being shown, their initials are shown instead. Nothing else on the page changes.
- Bios state only facts that were verified from public sources. Speakers without a supplied bio show only what Leapstar already knows.

## 2.5 The nine pathways (`/pathways`)

The nine ways Leapstar works with students, kept exactly as named in Leapstar's own program overview:

1. Real-time coaching from successful experts
2. Personalized one-on-one mentorship
3. Engaging class discussions
4. Book reading club
5. Family-inclusive and individual projects
6. Collaborative group projects
7. Dynamic networking club
8. Educational field trips
9. National speaking events

The one-line description under each name is **filler** and is marked for replacement; the names are final unless Leapstar says otherwise. The same page shows the four grade bands (elementary, middle school, high school, college), the two clubs, and the field trips.

## 2.6 Book Reading Club and Networking Club

- **Book Reading Club.** Students read a book together and discuss it. Middle school students meet with a parent or adult to choose the next book; one meet-up is on record in the archive. The club is linked from the Library page ("Read it with other students") and listed on the Pathways page.
- **Networking Club.** Students practise introducing themselves to peers and professionals. Listed on the Pathways page.

Neither club has its own sign-up yet. **Open question for Leapstar:** whether clubs need their own pages, membership lists, a reading schedule, or book assignments. If so, that is new backend scope (see 9.15).

## 2.7 Field trips

Trips take students to where the work happens: STEM Day at UT Austin, AT&T Stadium, the UBS office in Dallas, a McDonald's. Trips appear in the archive with the same flyer format under "Field Trip", and upcoming ones would appear with sessions.

## 2.8 Library (`/library`)

- **Books.** A shelf of recommended books grouped by theme (Mindset, Money, Building things, Science and space, People skills, Leadership). Today's books are real weekly picks by Carlos Vaz of CONTI Capital from his newsletter, each with his short take, the cover, and a link to his post.
- **Podcasts.** A list of picks, currently marked as samples.
- The library is switched on by a flag and stays.
- **Wanted next:** a way for any speaker to add books they recommend (see 9.12).

## 2.9 Gallery (`/moments`)

- A photo wall for sessions, trips and clubs.
- **Every photo needs permission before it appears.** All 32 existing session photos were taken off the site and are held in a folder the website does not serve. Each is listed with a permission switch that starts off. Until the first switch is turned on, the page explains that photos are on their way and why.
- A line on the page tells families how to have a photo removed.

## 2.10 About (`/about`)

- Leapstar's story, the three numbers, the **Team** (three people: Kiran Dhanalakoti, Founder and CEO; Sujan Sannidhi, VP of Operations; Anisha Dhanalakoti, **VP of Marketing**) and the **Board of directors**.
- The board is about to change. It lives in one data file with each entry flagged for review, so names can be swapped without touching the page.
- Bios, new headshots and staff emails on the Leapstar domain are still needed.

## 2.11 Speak with us, Join, Contact, FAQ

- **Speak with us (`/speak`):** for professionals who want to speak or host students at their office, and for organizations that want to partner. A short form.
- **Join (`/join`):** for adults who want to volunteer or help run the program.
- **Contact (`/contact`):** a general form, with `info@theleapstar.com` and the phone number.
- **FAQ (`/faq`):** plain answers about grades, invitations, the dashboard, recordings, speaker contacts, social media consent and volunteering. Questions Leapstar has not answered yet (cost, safety procedures, whether parents can stay) show a visible "answer needed" marker rather than a guess.

## 2.12 "Get notified"

An email sign-up in the footer of every page and on the events page: one email when a session is announced. It asks whether the person is a parent or a student.

## 2.13 Student accounts

### Sign-in and sign-up (`/sign-in`, `/sign-up`)

- Two ways in on both pages: **Continue with Google**, or email and password.
- A new account goes to step two, profile set-up. A returning account goes straight to the dashboard.
- Creating an account requires ticking a box to accept the Terms and Privacy Policy; the box is never pre-ticked, and the version accepted and the time are stored.

### Profile set-up (`/onboarding`)

One page that collects everything on the student's badge:

- profile **photo**
- profile **banner** (five colors, or an uploaded image, as on LinkedIn)
- full name
- **grade** and **school**
- student's **phone number**
- **email** (from the account, not editable)
- short **bio**
- **interests** (a set of topics to tap)
- three privacy choices, all starting off: appear in the Students directory; show first name to students at the same session; agree to be featured on social media and the website.

The same form opens from "Edit my profile" on the dashboard.

### The dashboard (`/dashboard`)

Everything a student needs on one page, with a row of shortcuts at the top (Next session, My sessions, Speaker contacts, Students, Volunteer, My profile):

- **The student badge:** banner, photo, name, grade and school, bio, email, phone, interests, and the count of sessions attended. It scrolls with the page. "Change banner" and "Edit my profile" open the profile form.
- **Your next session:** the flyer, title, date, time and place, with a button to see details and ask for a spot.
- **Sessions attended:** a large number and a stamp card with one star stamp per session.
- **My sessions:** each session the student attended. Choosing one opens its viewer:
  - the **recording**;
  - **Key moments:** a list of timestamps with short labels; tapping one jumps the video there;
  - **Transcript:** every line with its time; tapping a line jumps there;
  - **Presentation:** the speaker's slides when they shared them;
  - **Who was there:** first names of other students at that session who chose to be listed;
  - **Speaker contact:** the request form (below).
- **Speaker contacts:** the status of each request (waiting, approved, not approved).
- **Students:** a link to the directory, with the student's connection count.
- **Volunteer at a session:** roles a student can offer to help with (welcome table, room setup, question runner, session notes, new-student buddy). Tapping a role tells the team.

### Speaker contact requests

The meeting agreed students should not get speakers' details immediately. The flow:

1. A student who **attended** a session opens it on their dashboard and chooses "Speaker contact".
2. They write who they are, why they want to reach the speaker, and a parent or guardian's email.
3. The Leapstar team reviews the request in admin and approves or declines.
4. If approved, the student sees the speaker's contact details together with a **professionalism guide** (how to write a first message; copy a parent). The guide's text is still to come from Leapstar.

### Students directory (`/students`)

Leapstar wants students to find each other and work together, in the manner of LinkedIn:

- A searchable list of students with banner, photo, name, grade, school, bio and interests.
- Search by name, school or interest; filter by interest.
- Each card shows interests the two students share and sessions they both attended.
- **Connect** sends a request; the card shows "Request sent" and then "Connected". A second tab lists "My connections".
- A student appears in the directory only if they turned that on. Email and phone are never shown.
- It runs on six clearly labelled sample students today.

### Session recording pages (`/recordings/[id]`)

One page per session with the same viewer as the dashboard, for signed-in students who attended. It reads one data file per session. With no real data it shows "Recording coming soon".

## 2.14 Event sign-up

On each upcoming session: student's name, email, student's phone number, grade, and the optional box **"I agree to Leapstar featuring me on social media and the website."** The choice and the time it was made are stored. For invitation-only sessions the form is a request rather than a confirmed place.

## 2.15 Admin (`/admin`)

What the team can do on screen today:

- **Review speaker contact requests:** read who and why, approve or decline.
- **Create a session:** series line, headline, second line, speaker, date, time, venue, and a flyer upload, with a live preview of the Leapstar flyer.
- **See social media consent:** each person's choice and when it was made.
- **Attendance streaks** (switched off): students flagged for a reward after five sessions.

The admin screen has **no login** in this version.

## 2.16 Built but switched off

Controlled by `src/data/flags.ts`:

- **Loyalty streak:** counts sessions attended and flags a student for a reward after five. The data and the admin view exist; the student-facing wording is hidden.
- **Podcast page (`/podcast`):** an empty stub. Nothing links to it.

## 2.17 Legal pages and consent

Five pages, linked in the footer of every page: **Privacy Policy, Children's Privacy, Terms, Cookie Policy, Acceptable Use Policy.** They were written new from legal research rather than copied from the old site, in plain language, each with a short summary at the top. Every one carries a notice that it is a **draft for Leapstar's attorney** and marks the open questions on the page.

The Cookie Policy is generated from a list in the code (`src/data/storage.ts`), so it cannot drift from what the site actually does. Today the site sets no cookies and loads no outside scripts.

# 3. What came out of the December 2026 review meeting

| Asked for | What was done |
|---|---|
| Sessions are mentorship sessions, not courses | Course-style buttons removed; wording changed throughout |
| Upcoming first, past sessions into an archive, past shown without dates, every card the same | Done; `/events/archive` |
| A template for what each session looks like | The coded flyer in the "Founder Talks" format, used for every session |
| Speakers not separated into sections | One list |
| Missing speakers | Carlos Vaz and Dr. Arun Amaram added; the Kangralkars' session moved to past; Karthik Ravindran is the upcoming one |
| A bio page per speaker, short and scannable | Done, with "at a glance" facts |
| Students should not get speaker contacts straight away | Request, admin approval, then contact plus professionalism guide |
| Tagline "Building Great Mindsets" everywhere | Logo, hero, footer, flyers, page titles |
| Remove student photos | All removed and held until permission; gallery has per-photo switches |
| Keep speaker photos, flyers and company logos | Kept, each with a permission switch |
| Sign-up asks for name, email, student phone and social media permission | Done, with a timestamp |
| A strong student dashboard, all on one page | Section 2.13 |
| Previous sessions with video, key moments, transcript, presentation | The session viewer, with a labelled sample recording |
| Volunteering in the student area | Done |
| Anisha's title | VP of Marketing |
| Board in a file, flagged for review | Done |
| Keep the nine pathways; do not write new copy | Names kept; descriptions marked as filler |
| Keep the library | Kept |
| Loyalty streak, podcast | Built behind flags, hidden |
| Privacy and other policies | New drafts for the attorney, not the old site's text |
| `info@theleapstar.com`; staff emails on the domain | General address in place; staff addresses still needed |

**Still open from the meeting:** what the "small thing at the bottom right" should be; which logo file replaces the current one; the final pathway descriptions; exact staff emails; the final board.

# 4. What changed in the latest round

- **Home hero:** the full flyer was replaced by the next speaker's badge on a Leapstar lanyard (photo, organization logo, title, date stub). On desktop the badge turns over and becomes the full flyer in the section below as the visitor scrolls.
- **Mani Kumar removed** from speakers, sessions, bios and notes.
- **Sign-in flow:** "Continue with Google" added to sign-in and sign-up; sign-up is now two steps (account, then profile); signing out and back in returns to the same profile.
- **Profile:** one form for photo, banner, name, grade, school, phone, email, bio, interests and privacy choices, used for set-up and for editing.
- **Banner:** students can change the banner on their badge.
- **Badge scrolling fixed:** the badge no longer sticks to the screen, so all of it can be reached.
- **Students directory** added, with Connect.
- **Sign-in is routed through one file** (`src/lib/auth.ts`) so the real service can be connected without changing pages.

---

# PART B: THE BACKEND

# 5. Read this first

Three things make this handoff easier than it sounds:

1. **All stand-in data access is in two files.** `src/lib/portal.ts` holds every read and write the portal makes. `src/lib/auth.ts` holds every sign-in call. Replace the bodies of those functions and the screens keep working.
2. **Every place that needs a server is marked.** Search the code for `BACKEND-LATER`. Each marker has a one-line description of the call to make.
3. **All site content is in typed files** under `src/data/`. Moving it into a database is mechanical: the TypeScript types in `src/data/types.ts` are the schema.

The vendor choices in section 7 are recommendations with reasons, not requirements. Anything marked **Decision** needs an answer from Leapstar before you build it.

## 5.1 Run it

```
cd leapstar-web
npm install
npm run dev        # http://localhost:3000
npm run build      # must pass before any merge
npm run lint
```

Stack: Next.js 16 (App Router, `cacheComponents` on), React 19, Tailwind 4, TypeScript. **This Next.js version differs from older ones.** Read `AGENTS.md` and the docs in `node_modules/next/dist/docs/` before writing server code. Design rules are in `DESIGN.md`; missing content is listed in `CONTENT-NEEDED.md`.

## 5.2 Rules that came from Leapstar

- **Do not publish a photo, name or quote of a student without recorded consent.**
- **Do not invent content.** Placeholders are marked `TODO(content)`.
- **Speaker contact details are never public.**
- **Sessions are "mentorship sessions", not courses.**
- **Past sessions never show a date.**
- **The five legal pages are drafts** awaiting an attorney.
- **Do not change the visual design or the copy** while doing backend work.

# 6. What exists in code

## 6.1 Pages

| Route | What it is | Needs a backend? |
|---|---|---|
| `/` | Home, with the next speaker's badge that becomes the flyer on scroll | Reads events, speakers, organizations |
| `/events`, `/events/archive` | Upcoming and past sessions | Reads events |
| `/events/[id]` | One session with its form | **Yes**: sign-up |
| `/events/[id]/calendar.ics` | Calendar file | Reads events |
| `/speakers`, `/speakers/[id]` | Speakers and bios | Reads speakers |
| `/library` | Books and podcasts | Reads library |
| `/moments` | Gallery | Reads gallery |
| `/pathways`, `/about`, `/faq` | Content pages | Content only |
| `/speak`, `/join`, `/contact` | Forms | **Yes**: delivery |
| `/sign-in`, `/sign-up` | Google or email and password | **Yes**: auth |
| `/onboarding` | Profile set-up | **Yes** |
| `/dashboard` | The student's page | **Yes** |
| `/students` | Directory with Connect | **Yes** |
| `/recordings/[id]` | A session's recording | **Yes** |
| `/admin` | Admin screen | **Yes**, and it has **no login today** |
| Legal pages | Drafts | Content only |
| `/podcast` | Stub, switched off | Later |

## 6.2 Where the stand-in lives

| File | What it does today | What replaces it |
|---|---|---|
| `src/lib/auth.ts` | `google()`, `passwordSignIn()`, `passwordSignUp()`, `signOut()` against browser storage | The auth provider |
| `src/lib/portal.ts` | Profile, contact requests, sign-ups, draft events, connections, all in `localStorage` | API calls or server actions |
| `src/lib/portalData.ts` | Builds the dashboard's sessions from data files | Queries scoped to the signed-in student |
| `src/data/events.ts`, `speakers.ts`, `speakerProfiles.ts`, `programs.ts` | Sessions, speakers, organizations | Tables, edited in admin |
| `src/data/recordings/*.json` | One file per recording | Rows written by the video pipeline |
| `src/data/library.ts` | Books and podcasts | Table, with a speaker submission form |
| `src/data/gallery.ts` | Photo list with `permissionGranted` | Table plus storage |
| `src/data/portal.ts` | Interests, volunteer roles, sample students | Tables |
| `src/data/storage.ts` | The list the Cookie Policy is generated from | **Keep updating it** |
| `mockSend` in the form components | Pretends to send | Real submission |

## 6.3 One gap to close first

`src/lib/portalData.ts` sends every speaker's contact details to the browser with the dashboard page, and the screen hides them until a request is approved. That is acceptable only in a preview. **In production the server must return contact details only for requests it has checked are approved for that student.**

# 7. Recommended services

Picked to be few, affordable at Leapstar's size, and well documented. **Check current pricing and terms before committing; prices were not verified for this document.**

| Need | Recommendation | Why | Alternative |
|---|---|---|---|
| Hosting | Vercel | Built for Next.js; a private preview link for every change | Netlify, Cloudflare |
| Database, auth, file storage | Supabase | Postgres, Google sign-in, email and password, storage and row-level security in one account | Neon + Clerk + S3; Firebase |
| Sign-in | Supabase Auth with the Google provider | Fewest moving parts | Clerk, Auth.js |
| Email | Resend | Simple API, audiences, broadcasts, unsubscribe handling | Brevo, Mailchimp, Loops |
| Video | Mux | Direct upload, adaptive playback, signed playback for attendees only | Cloudflare Stream |
| Transcription | Mux generated captions, or AssemblyAI / Deepgram | Timestamps per line | Self-hosted Whisper |
| Key moments | Claude API (`claude-sonnet-5-5`) over the transcript | Structured JSON output | Any model with structured output |
| Background jobs | Inngest or Trigger.dev | Retries, step functions | Supabase queues |
| Spam protection | Cloudflare Turnstile | No tracking cookies | hCaptcha |
| Error tracking | Sentry | Standard | Vercel logs |

**Decision:** confirm with Leapstar. Every vendor that touches student data must be named in the Privacy Policy and bound not to use the data for its own purposes or to train models.

# 8. Data model

Postgres tables. Column lists are the minimum the screens need.

**`users`**: `id`, `email` (unique), `role` (`student` | `admin` | `speaker`), `provider` (`google` | `password`), `created_at`, `last_sign_in_at`.

**`student_profiles`**: `user_id`, `name`, `phone`, `grade`, `school`, `bio` (280 max), `photo_path`, `banner` (preset id or file path), `onboarded`, `directory_visible` (default false), `show_to_classmates` (default false), `social_media_consent` (default false), `social_media_consent_at`, `terms_version`, `terms_accepted_at`, `date_of_birth` or `age_band` (**Decision**, see 10.3), `parent_email`, `parent_consent_at`.

**`interests`** and **`student_interests`** (join).

**`speakers`**: `id` (slug), `name`, `title`, `org`, `topic`, `takeaway`, `headshot_path`, `permission_granted`, `glance` (JSON list of label and text), `bio` (JSON list of paragraphs), `public_links` (JSON), `logo_path`, `logo_name`, `sort_order`.

**`speaker_contacts`** (separate table; admins and approved requests only): `speaker_id`, `email`, `phone`, `linkedin`, `note`.

**`organizations`**: `id`, `name`, `logo_path`, `mark` (`square` | `wide` | `badge`), `permission_granted`, `sort_order`. Drives the "who students have met" wall.

**`events`**: `id` (slug), `kind` (`mentorship` | `field-trip` | `club`), `title`, `start_at`, `end_at`, `venue_name`, `venue_address`, `grades` (array), `pathway`, `access` (`open` | `invitation`), `description`, `host`, `flyer_path`, `flyer_alt`, `flyer_series`, `flyer_headline`, `flyer_subline`, `published`. Status is computed from the dates in `src/lib/events.ts`; do not store it.

**`event_speakers`** (join, with `sort_order`).

**`event_signups`**: `id`, `event_id`, `user_id` (nullable), `name`, `email`, `phone`, `grade`, `social_media_consent`, `social_media_consent_at`, `status` (`requested` | `confirmed` | `waitlist` | `declined`), `created_at`.

**`attendance`**: `event_id`, `user_id`, `marked_by`, `marked_at`. Only admins write this. It drives "My sessions", the stamp card, who can watch a recording, "who was there", and who can request a speaker's contact.

**`recordings`**: `event_id`, `status` (`uploaded` | `processing` | `needs_review` | `published` | `failed`), `video_asset_id`, `playback_id`, `duration_seconds`, `slides_path`, `published_at`, `failure_reason`.

**`recording_key_moments`**: `recording_id`, `at_seconds`, `label`, `sort_order`.

**`recording_transcript_lines`**: `recording_id`, `at_seconds`, `speaker_label`, `text`.

**`contact_requests`**: `id`, `student_id`, `speaker_id`, `event_id`, `who`, `why`, `parent_email`, `status` (`pending` | `approved` | `denied`), `created_at`, `decided_by`, `decided_at`.

**`connections`**: `requester_id`, `addressee_id`, `status` (`pending` | `connected` | `declined` | `blocked`), `created_at`, `responded_at`.

**`reports`**: `reporter_id`, `target_user_id`, `reason`, `created_at`, `handled_by`, `handled_at`.

**`volunteer_roles`** and **`volunteer_offers`** (`user_id`, `role_id`, `created_at`).

**`notify_subscribers`**: `email`, `audience` (`parent` | `student`), `confirmed_at`, `unsubscribed_at`, `source`.

**`library_books`**: the fields of `Book` in `src/data/library.ts`, plus `submitted_by_speaker_id`, `status` (`submitted` | `approved` | `hidden`). **`library_podcasts`** likewise.

**`gallery_photos`**: `file_path`, `alt`, `session`, `event_id`, `permission_granted`.

**`documents`**: `id`, `event_id` (nullable), `title`, `file_path`, `audience` (`attendees` | `students` | `admins`).

**`form_messages`**: `kind` (`speak` | `join` | `contact`), `payload` (JSON), `created_at`, `handled_at`.

**`audit_log`**: `actor_id`, `action`, `target`, `at`. Record every admin approval, attendance mark, consent change, publish and deletion.

## 8.1 Access rules (row-level security)

- A student reads and writes only their own profile.
- A student reads other students' **directory fields only** (name, photo, banner, grade, school, bio, interests) and only where `directory_visible` is true. Never email, phone, parent email or consent fields.
- "Who was there" returns first names only, for students with `show_to_classmates` true, to students with an attendance row for the same session.
- A student reads a recording, its key moments and transcript only with an `attendance` row for that session.
- A student reads `speaker_contacts` only through an endpoint that checks an `approved` request of theirs.
- Only `admin` writes events, speakers, organizations, attendance, recordings, documents and decisions.

# 9. What to build, feature by feature

Each entry: what the screen already does, what the server must do, and how you know it is done.

## 9.1 "Get notified"

**Screen:** `src/components/events/NotifyForm.tsx` collects an email and whether the person is a parent or a student.

**Server:**

1. `POST /api/notify` validates the email, checks Turnstile, inserts into `notify_subscribers`.
2. Send a confirmation email with a link (double opt-in). Set `confirmed_at` when clicked.
3. Add the confirmed address to a Resend audience (one for parents, one for students, or one audience with a field).
4. When an admin publishes a session, offer "Send announcement": a broadcast to confirmed subscribers with the session title, speaker, date, place and link.
5. Every email carries a one-click unsubscribe link and Leapstar's postal address.

**Leapstar must set up:** a Resend account, and DNS records (SPF, DKIM, DMARC) on `theleapstar.com`. Send from an address on that domain, for example `sessions@theleapstar.com`. The mailbox `info@theleapstar.com` is on Zoho; sending through Resend does not change where replies are read.

**Done when:** a new address receives the confirmation, appears in the audience after confirming, receives an announcement, and stops receiving after unsubscribing.

## 9.2 Sign-in and sign-out

**Screen:** `/sign-in` and `/sign-up` offer "Continue with Google" and email with password. A new account goes to `/onboarding`; a returning one to `/dashboard`. All calls go through `src/lib/auth.ts`.

**How Google sign-in works:** the button sends the person to Google; they choose an account; Google sends them back to a callback address on our site with a one-time code; our server exchanges the code for the person's name, email and photo, finds or creates the user, and sets a session cookie.

**Server:**

1. In Google Cloud Console create an OAuth client of type Web. Add the redirect address the auth provider gives you, for production and for previews. **Leapstar must own this Google Cloud project.**
2. Configure the consent screen with the Leapstar name, logo, and links to `/privacy` and `/terms`. Request only `email` and `profile`. Publish the consent screen so it is not limited to test users.
3. Replace `auth.google()` with the provider's redirect call. Remove the yellow "Preview step" block in `src/components/portal/AuthForm.tsx`; Google's own screen takes its place.
4. Replace `auth.passwordSignUp()` and `auth.passwordSignIn()`. Require email verification before the dashboard opens. Add "Forgot password" and a reset page.
5. Session in an httpOnly, Secure, SameSite=Lax cookie. Add it to `src/data/storage.ts`.
6. Middleware: signed-out visitors are redirected from `/dashboard`, `/onboarding`, `/students`, `/recordings/*`; anyone who is not an admin is refused at `/admin`.
7. `auth.signOut()` clears the session.
8. Store `terms_version` and `terms_accepted_at`. The Terms checkbox is on the email form today; **add it to `/onboarding` for Google accounts.**
9. If the same email signs in by Google after signing up with a password, link the two rather than creating a second user.

**Done when:** a Google account and an email account can each sign up, set up a profile, sign out, and sign back in to the same profile on a different device.

## 9.3 Profile set-up and the badge

**Screen:** `src/components/portal/ProfileForm.tsx`: photo, banner, name, grade, school, phone, email (read-only), bio, interests, three choices that start off.

**Server:**

1. `GET /api/me`, `PATCH /api/me`.
2. Photo and banner upload: signed upload address; accept JPEG, PNG, WebP up to 5 MB; resize on the server (photo 320 px square, banner 900 by 300); strip location data; private bucket; signed read addresses.
3. Write `social_media_consent_at` whenever that choice changes, and add an `audit_log` row.
4. Validate on the server what the form validates in the browser (name, grade, school and a 10-digit phone are required).

**Done when:** a profile edited on one device appears on another, and the consent time changes only when the consent box changes.

## 9.4 The dashboard

**Screen:** `src/components/portal/Dashboard.tsx`.

**Server:** one call, `GET /api/dashboard`, returning what `getPortalData()` returns today but for the signed-in student: the next upcoming session, and the sessions with an `attendance` row for them, each with its recording if published, plus their contact requests, volunteer offers and connection count.

Remove the `sampleData` flag and the yellow "Preview with sample data" banner once real attendance exists. Remove `sampleAttendedIds` and `sampleClassmates` from `src/data/portal.ts`.

**Done when:** two students who attended different sessions see different dashboards.

## 9.5 Event sign-up and invitations

**Screen:** `src/components/events/SignupForm.tsx`.

**Server:** `POST /api/events/:id/signups`. Send a confirmation with the calendar file. For invitation-only sessions the status starts as `requested` and an admin confirms or declines, each with an email. If signed in, attach `user_id` and prefill the form.

**Decision:** whether to collect a phone number from students under 13 or a parent's instead. Do not text any number without a separate opt-in.

## 9.6 Attendance

No real attendance screen exists yet. **Build:** in admin, open a session, see its sign-ups, tick who attended, add walk-ins by email, save. This writes `attendance` rows and is the single action that unlocks the recording, the stamp, "who was there" and the right to request a speaker's contact. Allow a CSV upload of emails for large sessions.

**Done when:** ticking a student makes the session appear on their dashboard within a page refresh.

## 9.7 Recordings: upload once, the rest happens by itself

**Screen:** `src/components/portal/SessionViewer.tsx` already plays a real video when `recording.video` is set, lists key moments that jump to the timestamp, shows the transcript and links the slides. The JSON shape is in `src/data/recordings/index.ts`; keep it.

**The pipeline:**

1. **Upload.** On a past session in admin, an admin chooses a video file. The browser uploads straight to Mux using a direct-upload address from `POST /api/admin/recordings/upload-url`. Create the `recordings` row with status `uploaded`. The admin can add the speaker's slides (PDF) at the same time.
2. **Encode.** Mux calls our webhook when the video is ready. Save `video_asset_id`, `playback_id`, `duration_seconds`. Status `processing`.
3. **Transcribe.** Request captions with timestamps (Mux or a transcription service). A webhook or job receives them. Save one row per line in `recording_transcript_lines` with start time and a speaker label.
4. **Key moments.** Send the transcript to the Claude API with instructions to return six to ten moments as JSON: `[{ "at": seconds, "label": "short plain description" }]`; to use only timestamps present in the transcript; to write labels a student would scan; to leave out students' names. Validate the JSON, check every `at` is within the duration, save to `recording_key_moments`. Status `needs_review`.
5. **Review.** An admin sees the video, moments and transcript in an edit screen. They can rename, add or delete a moment, correct transcript lines, and mark a section to cut (for example a student's question). Nothing reaches students before this step.
6. **Publish.** Status `published`. The session's dashboard card and `/recordings/[id]` show it to students with an attendance row. Optionally email attendees that it is ready.
7. **Playback.** Signed playback: the server issues a short-lived token per view after checking attendance.
8. **Failure.** On any failed step set status `failed` with the reason, show it in admin, and offer Retry for that step only.

Run steps 2 to 4 as background jobs, not inside a web request. Verify webhook signatures.

**Required by the privacy draft:** tell attendees before recording starts; use no tool that builds face or voice recognition templates; transcription and AI vendors must not train on Leapstar recordings; a parent can ask for a section to be cut.

**Done when:** an admin uploads one file and, without doing anything else, later finds the session in "needs review" with a playable video, a transcript and a list of moments; and after Publish an attendee can watch and a non-attendee cannot.

## 9.8 Speaker contact requests

**Screen:** `src/components/portal/ContactRequestPanel.tsx`; states none, pending, approved, denied.

**Server:**

1. `POST /api/contact-requests` checks the student attended that session. Insert as `pending`. Email the admins. Email the parent a copy.
2. `POST /api/admin/contact-requests/:id/decision` sets `approved` or `denied`, writes the audit log, emails the student and the parent.
3. `GET /api/contact-requests/:id/contact` returns the speaker's details only if the request is `approved` and belongs to the caller.
4. Limit to one open request per student per speaker.

**Decision (flagged as the highest-risk feature):** whether approval hands over contact details, or a staff member instead makes the introduction by email with the parent copied; and whether a parent must actively approve rather than be told. Build so either is possible.

## 9.9 Students directory and connections

**Screen:** `src/components/portal/StudentsDirectory.tsx`, on six sample students.

**Server:**

1. `GET /api/students?q=&interest=` returns only students with `directory_visible = true`, and only directory fields, with shared interests and shared sessions computed for the caller.
2. `POST /api/connections` creates a `pending` request. The receiver needs a "Requests" list to accept or decline; today the screen accepts on the sender's own tap, which must be replaced.
3. `DELETE /api/connections/:id` removes a connection. Add **Block** and **Report**; a report goes to the admins and into `reports`.

**Deliberately not built:** direct messages. Once connected, two students have no way to talk inside the site. **Decision:** what "connected" unlocks: a list only; each other's email; or a moderated group space.

**Read this before building it.** The privacy research found that profiles other users can see, and connections between minors, are the feature most likely to bring a youth organization under the Texas SCOPE Act and similar rules, and the feature behind the largest penalties against children's products. The front end takes the cautious line: listing is off until the student turns it on, and email and phone are never shown. Keep those defaults; add parent consent for students under 18 before a profile can be listed; add reporting and blocking before launch; have the attorney sign off on this feature specifically.

## 9.10 Volunteering

**Screen:** five roles on the dashboard.

**Server:** `PUT /api/me/volunteer` saves the list. Admin sees offers by role and by student. Optionally email the admins on a new offer, and let an admin attach an offer to a specific upcoming session.

## 9.11 Admin

**Screen today:** `/admin` (`src/components/portal/AdminPanel.tsx`). **Put it behind the admin role before anything else.**

Build these sections. Each is a list plus an edit form.

| Section | What an admin can do | Notes |
|---|---|---|
| Sessions | Create, edit, publish, unpublish. Change the **title**, date, venue, grades, description. Edit the three flyer lines. Pick speakers. Upload a flyer image. | With no flyer image the site draws the Leapstar flyer. Past sessions always use the drawn flyer. The home page badge and its scroll animation read the first upcoming session: its speaker photo, the organization logo from the speaker's profile, the title, the date, and the uploaded flyer image with its width and height. The badge-to-poster animation runs only when that session has an uploaded flyer image. |
| Speakers ("Meet the speakers") | Add, edit, reorder, remove. Upload a headshot. Edit the "at a glance" facts, full bio, public links. Tick "permission granted". Edit private contact details separately. | Permission off shows initials instead of a photo. |
| Organizations ("Who students have met") | Add an organization, upload its logo, tick "permission granted", reorder, remove. | Permission off shows the name as text. |
| Attendance | Section 9.6. | |
| Recordings | Section 9.7: upload, review, publish. | |
| Documents | Upload a PDF to a session (slides, handouts) or site-wide (the professionalism guide, the media release form). | Private bucket; signed addresses. |
| Contact requests | Approve or decline. | Section 9.8. |
| Sign-ups | See requests per session, confirm or decline, export CSV. | |
| Students | Search, view a profile, see consent with its time, close an account, export or delete a student's data on request, handle reports. | The Privacy Policy promises access and deletion. |
| Library | Approve or hide books and podcasts. | Section 9.12. |
| Gallery | Upload photos, tick "permission granted" per photo. | Public only when ticked. |
| Announcements | Send the "Get notified" email for a published session. | Section 9.1. |
| Volunteers | See offers by role. | |
| Team and board | Edit names, titles, photos, order. | The board is expected to change. |
| Pathways and FAQ | Edit the text. | Low priority; can stay in files. |
| Streaks | Students with five or more sessions. | Built; off by `flags.loyalty`. |
| Admins | Invite and remove admins. | Require two-step sign-in. |

When an admin saves content, public pages must update. The site caches schedule data for an hour (`cacheLife("hours")` in `src/lib/schedule.ts`); invalidate the cache after an admin save. Check the Next.js 16 docs for the current API.

## 9.12 How speakers add books

**Screen today:** `/library` reads `src/data/library.ts`.

**Build:**

1. An admin sends a speaker a private link (signed, expiring, no account needed).
2. The link opens a short form: title, author, why they recommend it in two or three sentences, shelf, optional link. Look up the cover from the ISBN, or let them upload one.
3. Submitting creates a `library_books` row with status `submitted`.
4. An admin reviews, edits if needed, approves. Approved books appear in the library with the speaker's name and link to their bio page.

**Decision:** whether speakers get real accounts (role `speaker`) so they can also edit their own bio and upload their slides. The private-link form is less work and is enough for books.

## 9.13 The other forms

`/speak`, `/join`, `/contact` call `mockSend`. Replace with `POST /api/forms/:kind`: validate, check Turnstile, save to `form_messages`, email `info@theleapstar.com`, send the sender a short acknowledgement.

## 9.14 Consent records

Wherever a consent box appears, store the choice **and the time**: account sign-up (Terms version), profile (social media, directory, classmates), event sign-up (social media). Admin must be able to answer "may we post this student?" from one screen before any photo goes out.

## 9.15 Clubs (only if Leapstar wants it)

Not built. If the Book Reading Club and Networking Club need their own space: a `clubs` table, memberships, a club page with the current book and next meeting, and an admin screen to set them. Estimate separately.

# 10. Security and privacy requirements

From the legal research done for this project. Treat as requirements unless Leapstar's attorney says otherwise.

## 10.1 Must have

- Admin routes checked on the server. Two-step sign-in for admins.
- Row-level security as in 8.1, with tests that try to read another student's data and expect a refusal.
- All uploads to private buckets, served by signed addresses. Strip location data from images.
- Rate limits and Turnstile on every public form and on sign-in.
- No personal data in addresses or query strings.
- Encrypted connections; secrets only in environment variables.
- A real deletion path: deleting a student removes profile, photo, connections, requests and sign-ups; the policy states how long backups keep copies.
- Retention jobs that delete data after the periods the attorney sets.
- Backups, and a tested restore.
- A written breach plan. Texas law sets notice deadlines.
- WCAG 2.2 AA for anything new, including the video player controls and captions.

## 10.2 Do not add without asking

- Google Analytics, Meta or TikTok pixels, session replay, chat widgets, or embedded YouTube that loads on page view. The site loads **no** third-party scripts today and the Cookie Policy says so. If analytics is wanted, use a cookieless one and add it to `src/data/storage.ts`.
- Text messages to numbers collected on forms.
- Any feature that lets an adult and a student message each other privately.

## 10.3 Decisions needed from Leapstar and its attorney

1. Age check at sign-up and verified parental consent for students under 13. The site has neither. Until decided, do not open accounts to under-13s.
2. Whether a ticked box is enough media consent for minors, or a signed parent release is required.
3. Retention periods for every data type.
4. The speaker-contact method (9.8) and Students directory safeguards (9.9).
5. Leapstar's exact legal name, address and tax status.
6. Whether recordings keep students' questions.

# 11. API summary

| Stand-in (`src/lib/`) | Endpoint |
|---|---|
| `auth.google()` | Provider redirect, then `GET /auth/callback` |
| `auth.passwordSignUp()` | `POST /auth/sign-up` |
| `auth.passwordSignIn()` | `POST /auth/sign-in` |
| `auth.signOut()` | `POST /auth/sign-out` |
| `usePortal().student` | `GET /api/me` |
| `updateStudent()` | `PATCH /api/me` |
| photo and banner pickers | `POST /api/me/uploads` |
| `toggleVolunteer()` | `PUT /api/me/volunteer` |
| `getPortalData()` | `GET /api/dashboard` |
| `addSignup()` | `POST /api/events/:id/signups` |
| `requestContact()` | `POST /api/contact-requests` |
| approved contact details | `GET /api/contact-requests/:id/contact` |
| `decideRequest()` | `POST /api/admin/contact-requests/:id/decision` |
| `setConnection()` | `POST /api/connections`, `PATCH /api/connections/:id`, `DELETE /api/connections/:id` |
| sample students | `GET /api/students` |
| `addDraft()`, `removeDraft()` | `POST`, `PATCH`, `DELETE /api/admin/events` |
| notify form | `POST /api/notify`, `GET /api/notify/confirm`, `GET /api/notify/unsubscribe` |
| `mockSend` | `POST /api/forms/:kind` |
| recording upload | `POST /api/admin/recordings/upload-url`; webhooks `POST /api/webhooks/video`, `POST /api/webhooks/transcript` |
| playback | `GET /api/recordings/:eventId/token` |
| attendance | `PUT /api/admin/events/:id/attendance` |
| book submission | `GET` and `POST /api/library/submit/:token` |
| speakers, organizations, library, gallery, documents, team | `GET`, `POST`, `PATCH`, `DELETE /api/admin/<resource>` |

Server actions are a fine substitute; the table is about what must exist, not the transport.

# 12. Sprints

Six sprints of about two weeks after a one-week start. Each ends with something Leapstar can click on a private preview link.

## Sprint 0: foundations (one week)

- Create the accounts in section 13. Leapstar owns every account; consultants are invited as members.
- Git repository with a protected main branch; a password-protected preview for every pull request.
- Schema and migrations from section 8. A seed script that loads `src/data/*.ts` into the tables.
- `.env.example` with every variable.

**Shows:** the current site on a preview link, reading sessions and speakers from the database.

## Sprint 1: sign-in and profiles

- Google and email sign-in, verification, forgot password, sign-out, route protection (9.2).
- Profile set-up and editing with photo and banner upload (9.3).
- Admin role and admin login.

**Shows:** sign up with Google on one device; see the same profile on another.

## Sprint 2: sessions, sign-ups, email

- Admin: sessions, speakers, organizations, flyer upload (9.11).
- Event sign-up and invitation requests with emails (9.5).
- "Get notified" with double opt-in, unsubscribe, announcements (9.1).
- Contact, speak and join forms (9.13).

**Shows:** an admin creates a session; it appears on the site; a visitor signs up and gets an email; subscribers get the announcement.

## Sprint 3: attendance and the dashboard

- Attendance marking (9.6).
- Dashboard from real data; sample data removed (9.4).
- Volunteering (9.10). Consent screen (9.14).

**Shows:** an admin marks a student present and the session appears on that student's dashboard with a stamp.

## Sprint 4: recordings

- The upload-to-publish pipeline, review screen, signed playback, slides and documents (9.7).

**Shows:** upload one video; review generated key moments and transcript; publish; watch as an attendee.

## Sprint 5: speaker contact, students, library

- Contact requests using the method the attorney approved (9.8).
- Students directory and connections with reporting and blocking, only after sign-off (9.9).
- Speaker book submissions (9.12). Gallery admin. Team and board editing.

**Shows:** the full student journey end to end.

## Sprint 6: hardening and launch

- Access-rule tests, rate limits, backup and restore test, retention jobs, deletion and export.
- Accessibility and performance passes; error tracking.
- Final legal pages from the attorney with real dates. Update `src/data/storage.ts`.
- Domain, DNS and email records. Redirects from the old site's addresses (`/privacy-policy`, `/terms-of-service`, `/cookie-policy`, `/acceptable-use`, `/student`, `/parent`, `/coach`, `/volunteer`, `/blogs`).
- The launch checklist in section 14.

## 12.1 Running this with coding agents

If the team uses AI coding agents, split the work so agents do not edit the same files:

- **Schema agent:** migrations, seed script, access rules and their tests.
- **Auth agent:** `src/lib/auth.ts`, the callback route, middleware.
- **Portal agent:** `src/lib/portal.ts`, `src/lib/portalData.ts`, the `/api/me`, dashboard, connections and contact-request routes.
- **Admin agent:** everything under `/admin`.
- **Pipeline agent:** recording upload, webhooks, jobs, the key-moments prompt.
- **Email agent:** notify, form delivery, templates.

Give each agent this document, `AGENTS.md`, `DESIGN.md` and the section it owns. Require `npm run build` and `npm run lint` to pass and a human review before any merge. Agents must not change the visual design or the copy.

# 13. Accounts and settings Leapstar needs to provide

| Item | Who | For |
|---|---|---|
| Access to DNS for `theleapstar.com` | Leapstar | Domain, email records |
| Google Cloud project and OAuth client | Leapstar owns; consultants configure | Google sign-in |
| Vercel team | Leapstar | Hosting and previews |
| Supabase organization | Leapstar | Database, auth, storage |
| Resend account and a sending address on the domain | Leapstar | Email |
| Mux account | Leapstar | Video |
| Claude API key (Anthropic Console) | Leapstar | Key moments |
| Transcription account, if not using Mux captions | Leapstar | Transcripts |
| List of admin email addresses | Leapstar | Admin access |
| Attorney-approved legal text and the decisions in 10.3 | Leapstar | Launch |
| The content in `CONTENT-NEEDED.md` | Leapstar | Launch |

Environment variables to expect: `NEXT_PUBLIC_SITE_URL`, `DATABASE_URL`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `RESEND_API_KEY`, `MUX_TOKEN_ID`, `MUX_TOKEN_SECRET`, `MUX_WEBHOOK_SECRET`, `MUX_SIGNING_KEY`, `ANTHROPIC_API_KEY`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `SENTRY_DSN`.

# 14. Launch checklist

- [ ] `/admin` requires an admin login; a student account is refused.
- [ ] No sample data: `SHOW_SAMPLE_RECORDING` is false; sample students, sample classmates and sample attended sessions are removed; every yellow "Preview" notice is gone.
- [ ] Every `BACKEND-LATER` marker is resolved or deliberately deferred.
- [ ] Every `TODO(content)` marker is resolved or the element is hidden.
- [ ] Legal pages are the attorney's final text with real dates; the draft notice is removed.
- [ ] `src/data/storage.ts` lists every cookie and third-party service in use.
- [ ] A student cannot read another student's private data (tested).
- [ ] A non-attendee cannot play a recording (tested).
- [ ] Emails pass SPF, DKIM and DMARC; unsubscribe works.
- [ ] Backups run and a restore has been tested.
- [ ] `robots.txt` blocks the private routes; the sitemap lists only public pages.
- [ ] Old-site addresses redirect.
- [ ] The person at Leapstar responsible for going live has approved.

# 15. Showing the current version to people

The site is not deployed. Three ways to show it:

1. **Screen recording.** Record a walkthrough of the home page, a session, sign-up with Google, the dashboard, Students and admin. No setup, nothing exposed.
2. **Password-protected preview link.** Push the repository to a private GitHub repository, import it into Vercel, and turn on deployment protection so only people with the password can open it. This is not "going live": it is a private address, the real domain is untouched, and no real student data exists in it because accounts stay in each viewer's own browser.
3. **In person or on a call.** Run `npm run dev` and share the screen.

Before sharing any link, remember `/admin` has no login in this version.

# 16. Content and open questions

See `CONTENT-NEEDED.md` for the full list. The ones that block backend work:

- The real volunteer roles and the list of interests (`src/data/portal.ts` has placeholders).
- The professionalism guide shown with approved speaker contacts.
- Speaker contact details, with each speaker's permission.
- Written permission for each speaker photo and each organization logo.
- What "connected" should unlock between students.
- Whether clubs need their own pages (9.15).
- Whether loyalty rewards and the podcast page are in scope for launch.
- From the meeting: the "small thing at the bottom right", the new logo file, the pathway descriptions, staff emails, the final board.
