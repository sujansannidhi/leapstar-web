import type { Metadata } from "next";
import { LegalDoc, type DocSection } from "@/components/pages/LegalDoc";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Children's privacy",
  description: "How Leapstar handles information, photos and recordings of students under 13 and under 18, how parents give and withdraw consent, and how to see or delete a child's information.",
};

const sections: DocSection[] = [
  {
    "id": "approach",
    "title": "Our approach",
    "blocks": [
      "Leapstar works with students from grade 3 to college, so many of our students are children. We follow the core protections of the federal children's privacy law (COPPA) for students under 13: tell parents plainly what we collect, ask a parent first, collect no more than we need, keep it no longer than we need, and let a parent see or delete it.",
      {
        "review": "COPPA generally does not apply to genuine nonprofits, so this is a voluntary commitment. Do not describe Leapstar as \"COPPA compliant\" or \"certified\". Confirm Leapstar's nonprofit status before relying on the exemption."
      }
    ]
  },
  {
    "id": "what",
    "title": "What we ask for, and what we never ask a child for",
    "blocks": [
      [
        "Asked for: name, email, phone number, grade, and optionally school, a short bio, interests and a profile photo.",
        "Recorded by us: which sessions your child attended.",
        "Never asked for: home address, precise location, Social Security number, or payment details."
      ],
      {
        "review": "For under-13s, decide whether to collect the parent's email and phone instead of the child's."
      }
    ]
  },
  {
    "id": "consent",
    "title": "Before a child under 13 has an account",
    "blocks": [
      "A parent or guardian must agree before a child under 13 has an account.",
      {
        "review": "The site does not yet check age or collect verified parental consent. Before under-13 accounts open, add: an age question at sign-up, a parent email step, and a consent method the attorney accepts (for example a signed form). Until consent arrives, hold only the parent's contact details and the child's first name, and delete them after a stated time."
      }
    ]
  },
  {
    "id": "choices",
    "title": "Your separate choices",
    "blocks": [
      "Each of these is a separate yes or no. Saying no to any of them does not cost your child their place in the program.",
      [
        "An account and dashboard for your child.",
        "Showing your child's first name to other students at the same session (off unless switched on).",
        "Photos, video or quotes of your child on our website or social media (off unless the box is ticked).",
        "Text messages (we do not send them without a separate yes)."
      ]
    ]
  },
  {
    "id": "who",
    "title": "Who can see your child's information",
    "blocks": [
      [
        "Leapstar's team.",
        "Other students at the same session: first name only, if switched on.",
        "The public: only with your consent for photos and social media.",
        "Service providers that host the site and send email, only to provide that service."
      ],
      "We do not use children's information for advertising and we do not sell it."
    ]
  },
  {
    "id": "speakers",
    "title": "Contact with speakers",
    "blocks": [
      "Speakers are adult volunteers. A student who attended a session can ask for that speaker's contact details. The student explains who they are and why, and gives a parent or guardian's email. Our team reviews every request, and the parent is told the decision. We ask students to copy a parent on every message to a speaker.",
      {
        "review": "The research found this is the highest-risk feature. Confirm the safeguards: active parent consent (not just notice) for under-18s, whether speakers are screened, and whether introductions should go through Leapstar staff with the parent copied rather than handing over contact details."
      }
    ]
  },
  {
    "id": "recordings",
    "title": "Recordings",
    "blocks": [
      "Some sessions are recorded. Recordings and transcripts are shown only to signed-in students who attended. We do not use face or voice recognition. Ask us to cut or correct any part that includes your child."
    ]
  },
  {
    "id": "keep",
    "title": "How long we keep it",
    "blocks": [
      {
        "review": "State the retention periods for children's information here, matching the Privacy Policy table."
      }
    ]
  },
  {
    "id": "rights",
    "title": "Your rights as a parent",
    "blocks": [
      `You can ask to see what we hold about your child, correct it, delete it, stop us collecting more, or withdraw any consent. Email ${site.email} or call ${site.phone}. We may ask a question or two to confirm you are the parent or guardian. Withdrawing consent for the online account does not remove your child from in-person sessions.`
    ]
  },
  {
    "id": "students",
    "title": "For students",
    "blocks": [
      [
        "We know your name, your grade, how to reach you, and which sessions you came to.",
        "Your teachers at Leapstar can see it. Other students can only see your first name, and only if you switch that on.",
        "We will not put your photo online unless you or your parent said yes.",
        "If anything on this site or at a session makes you uncomfortable, tell a parent and tell a Leapstar team member."
      ]
    ]
  }
];

export default function Page() {
  return <LegalDoc kicker="Legal" title="Children's privacy" intro="For parents and guardians: what we know about your child, who can see it, and how to change your mind." summary={["We ask for a small amount of information about your child to run sessions and their dashboard.", "Nothing about your child is made public unless you agreed, and you can undo that.", "Other students can see only your child's first name, and only if that is switched on.", "You can see, correct or delete your child's information at any time by emailing us."]} sections={sections} />;
}
