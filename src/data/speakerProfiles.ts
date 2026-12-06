/**
 * The public bio and the students-only contact details for each speaker's page (/speakers/[id]).
 *
 * PUBLIC: `glance`, `bio`, `links`. Only facts from public, official sources belong here.
 * STUDENTS ONLY: `contact`. Shown only to a signed-in Leapstar student who attended the
 * speaker's session AND whose contact request an admin has approved.
 * TODO(content): each speaker should approve their own entry, and say which contact
 * details (if any) Leapstar may pass on to approved students.
 */
export interface SpeakerLink {
  kind: "linkedin" | "website" | "org";
  label: string;
  url: string;
}
export interface SpeakerContact {
  email?: string;
  phone?: string;
  linkedin?: string;
  /** How the speaker prefers to be reached, in their words. */
  note?: string;
}
export interface SpeakerProfile {
  /** Quick-scan facts so a student can prepare questions in a minute. Label + one short line each. */
  glance?: { label: string; text: string }[];
  /** One paragraph per string. */
  bio?: string[];
  /** Public pages about the speaker (never a personal contact route). */
  links?: SpeakerLink[];
  /** Students only, after an approved contact request. */
  contact?: SpeakerContact;
  /** Logo of the speaker's organization, from /public/logos. Shown only when the speaker's permissionGranted is true. */
  logo?: { src: string; name: string };
}

export const speakerProfiles: Record<string, SpeakerProfile> = {
  "das-nobel": {
    logo: { src: "/logos/mtx.svg", name: "MTX Group" },
    glance: [
      { label: "Now", text: "Founder and Chief Executive Officer of MTX Group, a technology consulting company with an office in Frisco." },
      { label: "Known for", text: "Named an Ernst & Young Entrepreneur Of The Year 2021 National Award winner with co-founder Nipa Nobel." },
      { label: "Also", text: "Co-founded the Nobel Foundation." },
    ],
    bio: [
      "Das Nobel is the Founder and Chief Executive Officer of MTX Group, a technology consulting company with an office in Frisco, Texas.",
      "He co-founded the company with Nipa Nobel, and the two were named Ernst & Young Entrepreneur Of The Year 2021 National Award winners. He also co-founded the Nobel Foundation with Nipa Nobel.",
    ],
    links: [{ kind: "org", label: "MTX Group leadership page", url: "https://www.mtxg.ai/s/who-we-are-leadership" }],
    contact: { linkedin: "https://www.linkedin.com/in/dasnobel/" },
  },
  "christyl-johnson": {
    logo: { src: "/logos/nasa.svg", name: "NASA" },
    glance: [
      { label: "Most recently", text: "Deputy Associate Administrator of NASA's Space Technology Mission Directorate. Retired December 2025." },
      { label: "Before", text: "Deputy Director for Technology and Research Investments at NASA's Goddard Space Flight Center; Executive Director of the National Science and Technology Council at the White House." },
      { label: "Studied", text: "Ph.D. in systems engineering (George Washington University), master's in electrical engineering (Penn State), bachelor's in physics (Lincoln University)." },
    ],
    bio: [
      "Christyl C. Johnson, Ph.D., retired from NASA in December 2025 as Deputy Associate Administrator of the Space Technology Mission Directorate.",
      "She previously served as Deputy Director for Technology and Research Investments at NASA's Goddard Space Flight Center, and earlier as Executive Director of the National Science and Technology Council at the White House.",
      "She holds a Ph.D. in systems engineering from George Washington University, a master's degree in electrical engineering from Penn State, and a bachelor's degree in physics from Lincoln University.",
    ],
    links: [{ kind: "org", label: "NASA biography", url: "https://www.nasa.gov/people/christyl-johnson/" }],
  },
  "abid-abedi": {
    logo: { src: "/logos/icode.png", name: "iCode" },
    glance: [
      { label: "Now", text: "Founder and CEO of iCode, a coding and STEM education franchise based in Frisco." },
      { label: "Built", text: "Started the company in 2015 in Allen, Texas. It signed its 100th franchise agreement in 2024." },
    ],
    bio: [
      "Abid Abedi is the Founder and CEO of iCode, a coding and STEM education franchise based in Frisco, Texas.",
      "The company was founded in 2015 in Allen, Texas, and signed its 100th franchise agreement in 2024.",
    ],
    links: [
      { kind: "org", label: "iCode leadership page", url: "https://icodeschool.com/resources/leadership-new/" },
      { kind: "website", label: "iCode website", url: "https://icodeschool.com/" },
    ],
    contact: { linkedin: "https://www.linkedin.com/in/abid-abedi-a75a2411/" },
  },
  // TODO(content): bio from Dr. Amaram. Only his specialty is on record (Speaker Program Overview).
  "arun-amaram": {
    glance: [{ label: "Field", text: "Pediatrics, neonatal-perinatal medicine." }],
  },
  "david-shilson": {
    logo: { src: "/logos/frisco-police.svg", name: "Frisco Police Department" },
    glance: [
      { label: "Now", text: "Chief of Police, Frisco Police Department, since November 1, 2019." },
      { label: "Path", text: "Officer in College Station, joined Frisco PD in 2002, then deputy chief." },
      { label: "Studied", text: "Master's in public administration (UT Arlington), bachelor's (Texas A&M), FBI National Academy graduate." },
    ],
    bio: [
      "David Shilson is the Chief of Police of the Frisco Police Department, a role he has held since November 1, 2019.",
      "He joined the department in 2002 after working as an officer in College Station, and served as a deputy chief before his promotion.",
      "He holds a master's degree in public administration from the University of Texas at Arlington and a bachelor's degree from Texas A&M University, and is a graduate of the FBI National Academy.",
    ],
    links: [
      { kind: "org", label: "City of Frisco staff directory", url: "https://www.friscotexas.gov/directory.aspx?eid=80" },
      { kind: "org", label: "Frisco Police Administration", url: "https://www.friscotexas.gov/277/Administration" },
    ],
  },
  "kevin-haines": {
    logo: { src: "/logos/frisco-fire.png", name: "Frisco Fire Department" },
    // TODO(content): the city's directory entry for him was removed after April 2026. Confirm his current role.
    glance: [
      { label: "Role", text: "Battalion Chief at the Frisco Fire Department: operational battalion chief and chief of training." },
      { label: "Path", text: "U.S. Army Military Police Corps, Temple Fire Department, Plano Fire-Rescue, then Frisco as a Captain in 2016." },
      { label: "Studied", text: "Master's in public administration (University of North Texas), bachelor's in emergency management administration (West Texas A&M)." },
    ],
    bio: [
      "Kevin Haines joined the Frisco Fire Department in February 2016 as a Captain and was promoted to Battalion Chief in September 2018, serving as both an operational battalion chief and chief of training.",
      "He began his public safety career in the U.S. Army Military Police Corps and later served with the Temple Fire Department and Plano Fire-Rescue.",
      "He holds a master's degree in public administration from the University of North Texas and a bachelor's degree in emergency management administration from West Texas A&M.",
    ],
    links: [{ kind: "org", label: "Frisco Fire Department", url: "https://www.friscotexas.gov/1915/Fire" }],
  },
  // TODO(content): a bio and a company or LinkedIn link from Rohan. The old site notes he appeared on Dragons' Den and received an offer; confirm before publishing that.
  "rohan-kumar": { logo: { src: "/logos/zenergy.png", name: "Zenergy" } },
  "meridan-zerner": {
    logo: { src: "/logos/mzin.png", name: "Meridan Zerner Integrative Nutrition" },
    glance: [
      { label: "Now", text: "Registered dietitian nutritionist in Dallas. Runs Meridan Zerner Nutrition: dietitian, keynote speaker and media spokesperson." },
      { label: "Before", text: "More than two decades as a dietitian at Cooper Clinic in Dallas." },
      { label: "Studied", text: "Bachelor of Science (Syracuse University), master's in nutritional science (University of Oklahoma). Certified Specialist in Sports Dietetics." },
    ],
    bio: [
      "Meridan Zerner is a registered dietitian nutritionist in Dallas who runs Meridan Zerner Nutrition, where she works as a dietitian, keynote speaker and media spokesperson.",
      "She spent more than two decades as a dietitian at Cooper Clinic in Dallas and is a Certified Specialist in Sports Dietetics and a certified health and wellness coach.",
      "She holds a Bachelor of Science from Syracuse University and a master's degree in nutritional science from the University of Oklahoma.",
    ],
    links: [{ kind: "website", label: "Meridan Zerner Nutrition", url: "https://www.meridanzernernutrition.com/" }],
    contact: { linkedin: "https://www.linkedin.com/in/meridan-zerner" },
  },
  "saman-samii": {
    logo: { src: "/logos/ubs.svg", name: "UBS" },
    // TODO(content): public sources disagree on his exact title, so the bio states none.
    glance: [{ label: "Now", text: "Financial advisor with UBS Financial Services in Dallas, at the firm's 100 Crescent Court office." }],
    bio: ["Saman Samii is a financial advisor with UBS Financial Services in Dallas, based at the firm's 100 Crescent Court office."],
    links: [{ kind: "org", label: "UBS advisor page", url: "https://advisors.ubs.com/saman.samii/" }],
  },
  "andy-kumar": {
    logo: { src: "/logos/mcdonalds.svg", name: "McDonald's" },
    glance: [
      { label: "Now", text: "Multi-unit McDonald's franchisee in North Texas. Owns the restaurants with his wife, Susana." },
      { label: "Path", text: "Earned a law degree in India, moved to the United States, worked at and later owned gas stations, then became a McDonald's owner-operator in 2017." },
      { label: "Gives back", text: "Established a scholarship endowment at East Texas A&M University's College of Business." },
    ],
    bio: [
      "Anand (Andy) Kumar is a multi-unit McDonald's franchisee in North Texas who owns the restaurants with his wife, Susana.",
      "He earned a law degree in India, moved to the United States, and worked at and later owned gas stations before becoming a McDonald's owner-operator in 2017.",
      "The Kumars established a scholarship endowment at East Texas A&M University's College of Business.",
    ],
  },
  // TODO(content): bio from Carlos. These two facts come from the old site's event listing and the Leapstar library.
  "carlos-vaz": {
    logo: { src: "/logos/conti-capital.png", name: "CONTI Capital" },
    glance: [
      { label: "Now", text: "CEO of CONTI Capital." },
      { label: "Also", text: "Picks a book every week in The CONTI Pulse. The Leapstar library carries his picks." },
    ],
    links: [{ kind: "org", label: "CONTI Capital", url: "https://conticapital.com/" }],
  },
  "asha-kangralkar": {
    glance: [
      { label: "Now", text: "Co-Founder and Managing Partner of Starcore Capital, a Dallas-area multifamily real estate investment firm." },
      { label: "Built", text: "Co-founded AVACRAFT, a Plano-based cookware company, with her husband, Vivek." },
      { label: "Leads", text: "Investor relations, operational systems and strategic planning." },
    ],
    bio: [
      "Asha Kangralkar is Co-Founder and Managing Partner of Starcore Capital, a Dallas-area multifamily real estate investment firm, where she leads investor relations, operational systems and strategic planning.",
      "She is also a co-founder of AVACRAFT, a Plano-based cookware company she started with her husband, Vivek Kangralkar.",
    ],
    links: [
      { kind: "org", label: "Starcore Capital: about the team", url: "https://starcorecapital.com/about-us/" },
      { kind: "website", label: "AVACRAFT", url: "https://avacraft.com/" },
    ],
  },
  "vivek-kangralkar": {
    glance: [
      { label: "Now", text: "Founder and CEO of Starcore Capital, a Dallas-area multifamily real estate investment firm." },
      { label: "Before", text: "More than 18 years at Texas Instruments in technology and business leadership roles." },
      { label: "Built", text: "Co-founded AVACRAFT, a Plano-based cookware company, with his wife, Asha." },
    ],
    bio: [
      "Vivek Kangralkar is the Founder and CEO of Starcore Capital, a Dallas-area multifamily real estate investment firm.",
      "He previously spent more than 18 years at Texas Instruments in technology and business leadership roles. He is also a co-founder of AVACRAFT, a Plano-based cookware company he built with his wife, Asha Kangralkar.",
    ],
    links: [
      { kind: "org", label: "Starcore Capital: about the team", url: "https://starcorecapital.com/about-us/" },
      { kind: "website", label: "AVACRAFT", url: "https://avacraft.com/" },
    ],
  },
  "karthik-ravindran": {
    logo: { src: "/logos/microsoft.svg", name: "Microsoft" },
    glance: [
      { label: "Now", text: "General Manager at Microsoft, working on enterprise data and AI." },
      { label: "Path", text: "More than two decades at Microsoft across product, operations, marketing and sales." },
      { label: "Led", text: "Microsoft's internal data and analytics transformation and its data governance products, including Microsoft Purview." },
    ],
    bio: [
      "Karthik Ravindran is a General Manager at Microsoft working on enterprise data and AI, based in the Redmond, Washington area.",
      "Over more than two decades at the company he has led Microsoft's internal data and analytics transformation and its data governance products, including work on Microsoft Purview.",
    ],
    contact: { linkedin: "https://www.linkedin.com/in/ravindrankarthik/" },
  },
};
