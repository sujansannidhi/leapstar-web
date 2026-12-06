# Content needed before launch

Everything below shows on the site as a clearly marked placeholder (`[PHOTO: …]`, `[HEADSHOT: …]`, `[SAMPLE]`). Nothing has been filled with stock photos, invented quotes or made-up numbers.

## Decisions and facts to confirm
- [x] **Next real sessions**: Dec 5 (From Idea to Business, Asha & Vivek Kangralkar) and Dec 12 (Building a future worth creating with AI, Karthik Ravindran at the MTX office), taken from the two flyers.
- [ ] **Flyer headshots**: save the two flyer images (or the original photos) so the Kangralkar and Karthik Ravindran headshots can replace their placeholders. They're in `guestSpeakers` in `src/data/speakers.ts`.
- [ ] **Sujan Sannidhi's title**: the deck says "Chief of Operations", the brief says "VP of Operations".
- [ ] **Stats** in `src/data/stats.ts` (400+, 25+, 5+, since December 2024) and the "as of" month.
- [ ] **Horizontal logo lockup** (star beside wordmark) is OK to use in the header.
- [x] **CONTI Capital** as a partner: yes (shown in the logo grid).
- [ ] **Role emails** for the team section (e.g. operations@, hello@).
- [ ] **FAQ answers**: cost, grades, how invitations work, safety, photo policy, parking.
- [ ] **Student portal URL** for the Sign in link.
- [ ] **Social links** (Instagram, LinkedIn, others) in `src/data/site.ts`.
- [ ] **Safety line 3** on the homepage: who supervises students during a session, and how check-in and pick-up work (`src/components/home/HowItWorks.tsx`).
- [ ] **Past sessions**: real dates, venues and grades for each past speaker. The archive currently uses sample dates marked "Sample date" (`src/data/events.ts`).
- [ ] **Speaker takeaways**: one line per speaker for the detail panel (`takeaway` in `src/data/speakers.ts`).

- [x] **MTX office address**: 6303 Cowboys Way #400, Frisco, TX 75034 (from the Dec 12 flyer).
- [ ] **One designed 4:5 poster per event** (optional). Without one, the coded poster template is used. A real poster also becomes the event's share image.

- [ ] **Invitation process copy** on event pages ("The team reviews each request", "If a spot opens, you get an email", "you stay on the list"): confirm this matches how invitations really work (`src/components/events/SignupForm.tsx` and the event page).

- [ ] **About page**: the founding story in Kiran's words.
- [ ] **Join the team**: the real volunteer and intern roles (currently "[ROLES NEEDED]").
- [ ] **Partners**: what a partnership or sponsorship covers and how to start.
- [ ] **FAQ still unanswered**: cost, supervision and safety, whether parents can stay, how a family gets an invitation, how to get or withdraw the media consent form (`src/data/faq.ts`).
- [ ] **Legal review**: every "[LEGAL REVIEW NEEDED]" section of Privacy and Children's privacy (COPPA consent, retention, service providers, under-13 use of Get notified), plus the publish date.

## Brand files
- [ ] Master logo as SVG (star, wordmark, stacked and horizontal). The current PNGs in `public/brand/` were cut from the Speaker Program Overview cover.
- [ ] The star as a single SVG path, to replace the traced stroke used for the intro animation (`src/components/brand/StarStroke.tsx`).

## Photos (only students whose parents signed the media consent form)
- [x] Speaker headshots, board and leadership headshots, session photos, field trips, clubs and The Caddo Suite are now in place, all taken from the Speaker Program Overview (`public/photos/`).
- [ ] **Confirm consent** for every student who appears in those photos, especially the hero (students with Frisco Fire) and the stats band. Swap out any photo without a signed release.
- [x] Organization logos added for MTX Group, NASA, iCode, Frisco Police Department (patch, from friscotexas.gov), Frisco Fire Department (patch, from friscotexas.gov), Meridan Zerner Integrative Nutrition, UBS, McDonald's, UT Austin, AT&T Stadium and Microsoft (marked "Coming Dec 12"), in `public/logos/`.
- [x] Zenergy logo (supplied by Leapstar) and CONTI Capital logo (from conticapital.com) added.
- [ ] Confirm what CONTI Capital's involvement was (speaker, host or trip) so it can be credited correctly.
- [ ] **Written permission** from each organization to show its logo on the site.
- [ ] Hero: a wide group shot or a speaker at the front of the room; optional 10–20s muted loop under 3 MB, with a poster frame
- [ ] One photo per past session (Chief Shilson, Battalion Chief Haines, Dr. Johnson at MTX, iCode, Zenergy, nutrition, UBS, McDonald's, AI sessions)
- [ ] Field trips: UT Austin STEM Day, AT&T Stadium, McDonald's, UBS office
- [ ] One photo per pathway (nine)
- [ ] Book Reading Club and Networking Club

## Headshots
- [ ] All 10 past speakers (square, at least 800×800)
- [ ] Leadership: Kiran Dhanalakoti, Sujan Sannidhi, Anisha Dhanalakoti
- [ ] Board: Vish Annam, Dr. Arun Amaram, Anoop Goyal

## Partner logos (with permission)
- [ ] MTX Group, NASA, iCode, Frisco Police Department, Frisco Fire Department, Zenergy, Meridian Zerner Integrative Nutrition, UBS, McDonald's, UT Austin, AT&T Stadium / Dallas Cowboys (SVG preferred)

## Words
- [ ] Testimonials: students (first name + grade only), parents, speakers, each with written permission
- [ ] Bios of 2–3 sentences for the leadership team
- [ ] One takeaway per past speaker for the speaker panel
- [ ] Event descriptions (2–3 sentences each)

## Optional, sourced
The Speaker Program Overview cites external figures (YouScience 2025: about 7 in 10 recent grads had little or no confidence in their plans; Pew 2025–26: 4 in 10 teens online almost constantly, 64% use AI chatbots). These could support a "why this matters" line. Use them only with the source shown on the page.

## Speaker profiles (`src/data/speakerProfiles.ts`)
Bios and links come only from public, official sources (company leadership pages, NASA, the City of Frisco, the speakers' own sites). No personal emails or phone numbers are shown.
- [ ] **Each speaker approves their own bio and links** before launch.
- [ ] **Rohan Kumar**: nothing public could be verified for Zenergy. Needs a bio and a company or LinkedIn link from him. His page shows only name, title and topic for now.
- [ ] **Kevin Haines**: the city's directory entry for him was removed after April 2026. Confirm he is still a Frisco battalion chief.
- [ ] **Saman Samii**: public sources give two different UBS titles, neither "VP, Wealth Management". Confirm his exact title.
- [ ] **Karthik Ravindran**: "GM, Global Field CDAIO" is not confirmed by any public source (most recent: "General Manager, Enterprise Data and AI"). Confirm his title.
- [ ] **Abid Abedi**: iCode's site says "Founder & CEO", without "Chairman".
- [ ] **Asha Kangralkar**: Starcore's site says "Co-Founder & Managing Partner", and the firm calls itself "Starcore Capital".
- [ ] **Meridan Zerner**: confirm whether she is still with Cooper Clinic (the bio describes it as past).
- [ ] **Andy Kumar**: no public company page or LinkedIn found, so his page has no links.
- [ ] Optional: David Shilson's office email and phone are published by the city. They are left off his page; say if you want them shown.

## Library (`src/data/library.ts`)
- [x] **Books**: the 9 most recent weekly picks from The CONTI Pulse (Carlos Vaz, CONTI Capital, on LinkedIn), Oct 2 to Nov 27, 2026. Add each new week to the top of `books`.
- [ ] **The 6 podcasts are still sample picks**, shown with a "Sample picks" chip. Send the real list, then set `podcastsSample` to false.
- [ ] Confirm CONTI Capital and Carlos Vaz are happy to be named as the source of the picks. Each book shows his take in paraphrase and links to his LinkedIn article. With his written OK, his exact words can replace the paraphrase (`take` in `src/data/library.ts`).
- [ ] **Book covers** in `public/books/` were captured from his LinkedIn posts at about 420px wide. Replace with publisher files if sharper ones are needed.
- [ ] **CONTI Capital**: confirm the sponsor wording ("Presented by CONTI Capital") and that it covers the books only, not the podcasts.
- [ ] Is there a Leapstar podcast of its own? If so, it should lead the podcasts section.

---

## December 2026 update: what is still needed (search the code for `TODO(content)`)

### Questions for Kieran
- What the "small thing at the bottom right" should be. Nothing was added.
- The updated logo file. The current mark is used, with the tagline set under the wordmark in code (`src/components/brand/Logo.tsx`).
- The final nine pathways and their descriptions. The nine names are kept; every description line is filler (`src/data/pathways.ts`).
- Exact `@theleapstar.com` staff emails (`src/data/people.ts`). Only info@theleapstar.com is shown.
- The final board. Every entry is flagged (`src/data/people.ts`).

### People
- Team: a 2-3 sentence bio and a new headshot each. Sujan's title: "VP of Operations" (site) or "Chief of Operations" (deck)?
- Speakers with no bio yet: Carlos Vaz, Dr. Arun Amaram, Rohan Kumar. Headshot missing: Carlos Vaz.
- Kevin Haines' current role; Saman Samii's exact title; whether to mention Rohan Kumar's Dragons' Den appearance.
- Speaker contact details for approved requests (`contact` in `src/data/speakerProfiles.ts`). Only four LinkedIn links are on file.
- Written permission from each speaker (photo, name) and each organization (logo). Switch any `permissionGranted` to `false` to hide one.

### Sessions
- Carlos Vaz session: real title and grades. Flyer wording for every past session was written from the old site's topics; check each (`flyerCopy` in `src/data/events.ts`).
- The real date for the Christyl Johnson session (used only for sort order).
- Real recordings, key moments, transcripts and slides (`src/data/recordings/*.json`). Set `SHOW_SAMPLE_RECORDING` to `false` before launch.

### Students and photos
- Photo permissions. All 32 session photos are held in `content-hold/photos/` and listed in `src/data/gallery.ts` with `permissionGranted: false`.
- The professionalism guide shown with approved speaker contacts (`src/data/portal.ts`).
- The real volunteer roles and the list of interests (`src/data/portal.ts`).
- Instagram URL.

### Legal (all five pages are drafts for the attorney; each open point is marked on the page)
- Legal name, mailing address, verified tax status. The site says "nonprofit" in several places; confirm before launch.
- Retention periods, named service providers, response times.
- Age check and verified parental consent for under-13 accounts; a signed media release for minors.
- Safeguards for the speaker-contact flow.
- Before launch: real sign-in, an admin login, and the backend. `/admin` is open and browser-only today.
