/**
 * FAQ. Only true answers. `answer: null` renders a visible [ANSWER NEEDED] marker
 * and is left out of the FAQPage structured data.
 */
export interface FaqItem {
  id: string;
  q: string;
  answer: string[] | null;
  needed?: string;
}

export const faq: FaqItem[] = [
  {
    id: "cost",
    q: "How much does it cost?",
    answer: null,
    needed: "Is every session free? Do field trips have a cost?",
  },
  {
    id: "grades",
    q: "What grades is Leapstar for?",
    answer: [
      "Students in grades 3–12, plus college students. Elementary (grades 3–5), middle school (6–8), high school (9–12) and undergrads each have sessions aimed at them, and every event lists the grades it's for.",
    ],
  },
  {
    id: "invitations",
    q: "How do invitations work?",
    answer: [
      "Most Leapstar sessions are by invitation. Some are open for sign-up; each event shows whether it's \"Invitation only\" or \"Enrolling now\".",
      "To hear about sessions, leave a parent email with Get notified.",
    ],
    needed: "Who decides invitations, and how a family gets one.",
  },
  {
    id: "when-where",
    q: "When and where are sessions?",
    answer: [
      "Mostly on Saturdays in Frisco, Texas. Many are held at The Caddo Suite, 12800 Westridge Blvd, Frisco. Field trips go to the host's site, such as UT Austin, AT&T Stadium, McDonald's and the UBS office.",
    ],
  },
  {
    id: "safety",
    q: "Who supervises students, and is it safe?",
    answer: null,
    needed: "Adult supervision, check-in and pick-up, background checks for volunteers and speakers.",
  },
  {
    id: "photos",
    q: "Will my child be photographed?",
    answer: [
      "Leapstar only uses photos of students whose parent or guardian has signed the Leapstar Media and Social Media Consent Form. Students are never named by surname on this site.",
    ],
    needed: "How to get the form and how to withdraw consent.",
  },
  {
    id: "parking",
    q: "Where do we park?",
    answer: ["At The Caddo Suite, there's an outside parking lot. Field trip events list their own arrival details."],
  },
  {
    id: "parents-stay",
    q: "Can parents stay for the session?",
    answer: null,
    needed: "Whether parents can stay in the room.",
  },
  {
    id: "account",
    q: "What is the student dashboard?",
    answer: [
      "A single page for each student: the sessions they attended, the recording of each one with its key moments and transcript, the next session, speaker contact requests, and ways to volunteer.",
      "Create an account from the Sign in page. A parent or guardian should set it up for a student under 18.",
    ],
  },
  {
    id: "recordings",
    q: "Can I watch a session I attended again?",
    answer: ["Yes, once the recording is ready. Sign in and open the session on your dashboard. Recordings are only shown to students who attended that session."],
  },
  {
    id: "speaker-contact",
    q: "How can a student get in touch with a speaker?",
    answer: [
      "Speaker contact details are not posted on the site. A student who attended the session can ask for them from their dashboard by saying who they are and why they would like to reach the speaker.",
      "The Leapstar team reviews every request and tells a parent or guardian the decision.",
    ],
  },
  {
    id: "social-consent",
    q: "Will my child appear on social media or the website?",
    answer: [
      "Only if the box \"I agree to Leapstar featuring me on social media and the website\" was ticked. It is never ticked for you, and you can change the choice at any time from the dashboard or by emailing the team.",
    ],
  },
  {
    id: "volunteer",
    q: "Can students volunteer?",
    answer: ["Yes. On the dashboard, under Volunteer at a session, a student can pick what they would like to help with and the team will follow up."],
  },
];
