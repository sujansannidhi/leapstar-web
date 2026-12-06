import type { Metadata } from "next";
import { LegalDoc, type DocSection } from "@/components/pages/LegalDoc";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Acceptable use policy",
  description: "How students, parents, speakers and volunteers are expected to behave on the Leapstar website and with each other.",
};

const sections: DocSection[] = [
  {
    "id": "who",
    "title": "Who this is for",
    "blocks": [
      "Everyone who uses a Leapstar account or this website: students, parents and guardians, speakers, volunteers and the Leapstar team."
    ]
  },
  {
    "id": "respect",
    "title": "Be respectful",
    "blocks": [
      "No bullying, harassment, threats, hateful language or sexual content, on the site or in a message to anyone you met through Leapstar."
    ]
  },
  {
    "id": "privacy",
    "title": "Protect other people's privacy",
    "blocks": [
      [
        "Do not share another student's name, contact details or photo.",
        "Do not take screenshots or recordings of other students, or of the list of who attended a session.",
        "Do not post about another student without their say-so."
      ]
    ]
  },
  {
    "id": "adults",
    "title": "Adults and students",
    "blocks": [
      "An adult and a student under 18 should not message or meet one to one in private. Keep a parent, guardian or Leapstar team member copied or present."
    ]
  },
  {
    "id": "speakers",
    "title": "Contacting speakers",
    "blocks": [
      [
        "Ask through your dashboard. Do not look for a speaker's personal accounts or number another way.",
        "Write the way you would to a teacher you respect. Say who you are, which session you attended and what you would like to ask.",
        "Copy a parent or guardian on every message.",
        "A speaker may not reply, and that is fine. Do not send repeated messages."
      ]
    ]
  },
  {
    "id": "recordings",
    "title": "Recordings and materials",
    "blocks": [
      "Watch and read as much as you like. Do not download, copy, repost or share recordings, transcripts or presentations."
    ]
  },
  {
    "id": "honesty",
    "title": "Be honest",
    "blocks": [
      "Do not pretend to be someone else, give a false age, claim to be a parent or guardian when you are not, or share your account."
    ]
  },
  {
    "id": "site",
    "title": "Do not break the site",
    "blocks": [
      "No scraping, bots, bulk downloading, probing for weaknesses or uploading harmful files."
    ]
  },
  {
    "id": "report",
    "title": "If something is wrong",
    "blocks": [
      `Email ${site.email} or call ${site.phone}. You do not need an account to report a concern, and no one will be treated badly for reporting in good faith.`,
      "In an emergency call 911. To report suspected abuse or neglect of a child in Texas, call the Texas Abuse Hotline at 1-800-252-5400.",
      {
        "review": "Confirm the hotline number and name a specific person or role who receives reports."
      }
    ]
  },
  {
    "id": "consequences",
    "title": "What happens if the rules are broken",
    "blocks": [
      "Depending on how serious it is, we may give a reminder, remove content, pause an account or close it. Where safety is involved we act straight away, and we report to the authorities when the law requires. We tell a parent or guardian when the student is under 18. You can ask a second Leapstar team member to review a decision by emailing us within 14 days.",
      {
        "review": "Confirm the review period and who the second reviewer is. Volunteers and interns should also sign a separate code of conduct."
      }
    ]
  }
];

export default function Page() {
  return <LegalDoc kicker="Legal" title="Acceptable use policy" intro="How we expect everyone to treat the site and each other. Short enough to read in two minutes." summary={["Be kind and be honest.", "Keep other people's details and photos private.", "Watch recordings; do not copy or share them.", "Contact speakers only through an approved request, and copy a parent.", "If something worries you, tell us."]} sections={sections} />;
}
