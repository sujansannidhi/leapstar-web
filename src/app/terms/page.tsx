import type { Metadata } from "next";
import { LegalDoc, type DocSection } from "@/components/pages/LegalDoc";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms for using the Leapstar website and student accounts.",
};

const sections: DocSection[] = [
  {
    "id": "who",
    "title": "Who we are",
    "blocks": [
      `Leapstar is a student mentorship organization in ${site.city}. Email ${site.email} or call ${site.phone}.`,
      {
        "review": "Insert Leapstar's legal name and address. State tax status only if verified."
      }
    ]
  },
  {
    "id": "cover",
    "title": "What these terms cover",
    "blocks": [
      "These terms cover your use of this website and of a Leapstar account. Attending a session, a field trip or a club in person may need a separate form signed by a parent or guardian. If a signed form and these terms disagree, the signed form applies."
    ]
  },
  {
    "id": "agree",
    "title": "Who can agree",
    "blocks": [
      "You must be 18 or older to agree to these terms for yourself. If the student is under 18, a parent or guardian agrees on the student's behalf, confirms they have the authority to do so, and is responsible for the student's use of the site.",
      "You agree by ticking the box when you create an account. We record which version you agreed to and when."
    ]
  },
  {
    "id": "accounts",
    "title": "Accounts",
    "blocks": [
      [
        "Give accurate information.",
        "One person per account. Do not share your sign-in details.",
        "Tell us if you think someone else has used your account.",
        "A parent or guardian can ask to see or close their child's account."
      ]
    ]
  },
  {
    "id": "sessions",
    "title": "Sessions and sign-up",
    "blocks": [
      "Most sessions are by invitation. Signing up or asking for an invitation is a request; it does not guarantee a place. Dates, places and speakers can change, and a session can be cancelled. We will tell the people signed up as soon as we can.",
      "Leapstar sessions are mentorship sessions. They are not courses, and we do not promise any grade, admission, internship, job or other result."
    ]
  },
  {
    "id": "speakers",
    "title": "Speakers and contact requests",
    "blocks": [
      "Speakers are independent volunteers. What they say is their own view, not Leapstar's advice, and not professional advice of any kind (financial, legal, medical or otherwise).",
      "A student who attended a session may ask for that speaker's contact details. Our team may approve or decline any request. An approval is not a promise of mentorship, an internship or a reference, and a speaker may choose not to reply. Students under 18 should copy a parent or guardian on every message.",
      {
        "review": "Confirm the safeguards for this flow with the attorney before it goes live (see the Children's Privacy notice)."
      }
    ]
  },
  {
    "id": "recordings",
    "title": "Recordings and transcripts",
    "blocks": [
      "Recordings, key moments, transcripts and presentations are for the personal use of students who attended. Do not download, copy, repost or share them. Transcripts may contain mistakes."
    ]
  },
  {
    "id": "content",
    "title": "Your content and ours",
    "blocks": [
      "What you add to your profile stays yours. You let us show it inside your dashboard and, for your first name, to other students if you switched that on. You can remove it at any time.",
      "The Leapstar name, logo, site design and text belong to Leapstar. Company names and logos shown on the site belong to their owners and are used to identify where a speaker works; they do not mean that company sponsors or endorses Leapstar.",
      {
        "review": "Get written permission for each logo and each speaker photo, or show names as plain text. Add a copyright complaints contact only after an agent is registered with the U.S. Copyright Office."
      }
    ]
  },
  {
    "id": "use",
    "title": "Acceptable use",
    "blocks": [
      "Everyone who uses the site agrees to the Acceptable Use Policy."
    ]
  },
  {
    "id": "safety",
    "title": "Safety",
    "blocks": [
      "Leapstar reports suspected abuse or neglect of a child as Texas law requires. Nothing in these terms limits that, and nothing in these terms asks you to give up any right to report a concern to the authorities.",
      {
        "review": "Do not state that volunteers or speakers are background-checked, trained or vetted unless that is true for every one of them. Link a safeguarding statement here once written."
      }
    ]
  },
  {
    "id": "fees",
    "title": "Fees and donations",
    "blocks": [
      "Nothing is sold on this site, and it takes no payments.",
      {
        "review": "If donations are added, use exact, verified wording about tax status."
      }
    ]
  },
  {
    "id": "asis",
    "title": "The website is provided as is",
    "blocks": [
      "WE WORK TO KEEP THIS WEBSITE ACCURATE AND AVAILABLE, BUT WE PROVIDE IT \"AS IS\". IT MAY HAVE ERRORS OR BE UNAVAILABLE AT TIMES.",
      "To the extent the law allows, Leapstar is not liable for indirect losses that come from using the website. This limit applies to the website only. It does not apply to in-person activities, to gross negligence or deliberate wrongdoing, or to anything the law does not allow us to limit.",
      {
        "review": "Attorney to confirm the wording and that it meets the Texas rules on conspicuous disclaimers. The research advises against putting a mandatory arbitration clause, a class-action waiver or any release of injury claims in website terms."
      }
    ]
  },
  {
    "id": "closing",
    "title": "Closing or suspending an account",
    "blocks": [
      "You can close your account at any time by emailing us. We can suspend or close an account that breaks these terms or the Acceptable Use Policy. We tell a parent or guardian when the student is under 18, and you can ask a second team member to look at the decision."
    ]
  },
  {
    "id": "changes",
    "title": "Changes to these terms",
    "blocks": [
      "We will post any new version here with its date and email account holders at least 30 days before it takes effect. Changes apply from that date forward, not to the past. For a change that matters, we will ask you to agree again."
    ]
  },
  {
    "id": "law",
    "title": "Law and disagreements",
    "blocks": [
      "Texas law applies to these terms. If you have a complaint, please write to us first so we can try to settle it within 30 days.",
      {
        "review": "Name the county whose courts will hear disputes, and add the standard closing clauses (severability, no waiver, order of precedence)."
      }
    ]
  }
];

export default function Page() {
  return <LegalDoc kicker="Legal" title="Terms of use" intro="The rules for using this website and a Leapstar account, in plain language." summary={["These terms cover the website and accounts. In-person sessions have their own signed forms.", "If a student is under 18, a parent or guardian agrees to these terms for them.", "Signing up for a session is a request, not a guaranteed place.", "Recordings are for the students who attended. Please do not copy or share them.", "We will tell you before these terms change."]} sections={sections} />;
}
