import type { Metadata } from "next";
import { LegalDoc, type DocSection } from "@/components/pages/LegalDoc";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Leapstar collects from families, students, speakers and visitors, why, who can see it, how long it is kept and how to change or delete it.",
};

const sections: DocSection[] = [
  {
    "id": "who",
    "title": "Who we are",
    "blocks": [
      `Leapstar is a student mentorship organization in ${site.city}. Email ${site.email} or call ${site.phone}.`,
      {
        "review": "Add Leapstar's exact legal name, its mailing address, and the role of the person responsible for privacy. State nonprofit or 501(c)(3) status here only once confirmed from the formation documents and IRS letter."
      }
    ]
  },
  {
    "id": "scope",
    "title": "What this policy covers",
    "blocks": [
      "This policy covers this website, student accounts, session sign-ups, and the recordings and photos made at Leapstar sessions. A separate Children's Privacy notice explains how we treat students under 13."
    ]
  },
  {
    "id": "collect",
    "title": "What we collect",
    "blocks": [
      {
        "table": {
          "head": [
            "Where",
            "What we ask for",
            "Required?"
          ],
          "rows": [
            [
              "Get notified",
              "Email address; whether you are a parent or a student",
              "Email is required"
            ],
            [
              "Session sign-up",
              "Student's name, email, student's phone number, grade, and the social media choice",
              "All but the social media choice"
            ],
            [
              "Student account",
              "Name, email, phone number, grade, school, a short bio, interests, a profile photo, and your two visibility choices",
              "Name, email and phone; the rest is optional"
            ],
            [
              "Attendance",
              "Which sessions a student attended, recorded by our team",
              "Recorded by us"
            ],
            [
              "Speaker contact request",
              "Who the student is, why they want to reach the speaker, and a parent or guardian's email",
              "Yes, to make a request"
            ],
            [
              "Volunteering",
              "Which volunteer roles a student offered to help with",
              "Optional"
            ],
            [
              "Speak, partner, join or contact forms",
              "Name, email, organization and your message",
              "Yes, to send the form"
            ],
            [
              "Session recordings",
              "Video and audio of a session, a written transcript, and a list of key moments",
              "See Recordings below"
            ]
          ]
        }
      },
      "We do not ask for a home address, a Social Security number, payment details or precise location.",
      {
        "review": "Decide whether a student phone number is needed for students under 13, or whether a parent's number should be collected instead. Decide whether any health or allergy details are collected for field trips; if so they must be listed here and deleted after the trip."
      }
    ]
  },
  {
    "id": "why",
    "title": "Why we use it",
    "blocks": [
      [
        "To run sessions: confirm a spot, send the time and place, and record attendance.",
        "To run the student dashboard: show a student their sessions, recordings and requests.",
        "To decide speaker contact requests.",
        "To answer messages sent through our forms.",
        "To tell families about upcoming sessions, if they asked to be told."
      ],
      "We do not sell personal information. We do not use it for advertising, and we do not build advertising profiles."
    ]
  },
  {
    "id": "who-sees",
    "title": "Who can see it",
    "blocks": [
      [
        "Leapstar's team, to run the program.",
        "Other students at the same session: a student's first name only, and only if that student switched this on in their profile. It is off to begin with. No photo, school, contact detail or bio is shown to other students.",
        "The public: a student's name, photo or words appear on our website or social media only with the consent described below.",
        "Speakers: we do not give speakers a student's details. When a contact request is approved, the student receives the speaker's details, not the other way round.",
        "Service providers that host the website and send our email, under contract and only to provide that service.",
        "Authorities, when the law requires it or when someone's safety is at risk."
      ],
      {
        "review": "Name the actual service providers once chosen (hosting, sign-in, database, email, video storage, transcription), and confirm each contract forbids them using the data for their own purposes."
      }
    ]
  },
  {
    "id": "media",
    "title": "Photos, social media and the website",
    "blocks": [
      "When signing up, a student or parent can tick: \"I agree to Leapstar featuring me on social media and the website.\" The box is never ticked for you. We store the choice and the date and time it was made.",
      "Without that consent we do not post a photo, name or quote of a student. A parent or guardian should make this choice for a student under 18.",
      "You can withdraw consent at any time from the dashboard or by emailing us. We will stop new posts and remove existing ones from our website and our own social media accounts. We cannot recall copies that other people have already saved or shared.",
      {
        "review": "A ticked box may not be enough on its own for minors. The research recommends a separate, signed media release from a parent or guardian, listing each use (website, social media, print), with a clear way to revoke. Confirm the form and whether the box can stand in for it for students 13 to 17."
      }
    ]
  },
  {
    "id": "recordings",
    "title": "Recordings, transcripts and AI",
    "blocks": [
      "Some sessions are recorded. We tell attendees before recording starts. Recordings, key moments and transcripts are shown only to signed-in students who attended that session.",
      "Transcripts and key moments may be produced with software, including AI tools, and checked by a person. They can contain mistakes, and they can capture a name or school that someone says aloud. Ask us to correct or cut any part.",
      {
        "review": "Confirm before launch: (1) how attendees and parents are told about recording; (2) that no tool used creates face or voice recognition templates (Texas biometric law); (3) that no vendor may train its models on Leapstar recordings; (4) whether students' questions are kept in recordings or edited out."
      }
    ]
  },
  {
    "id": "cookies",
    "title": "Cookies and tracking",
    "blocks": [
      "This site sets no advertising or analytics cookies and loads no tracking pixels. It keeps two small items in your browser so the site works. The Cookie Policy lists each one."
    ]
  },
  {
    "id": "messages",
    "title": "Email and text messages",
    "blocks": [
      "We email families who asked to be notified about sessions, and we email about a session you signed up for. Every notification email has an unsubscribe link.",
      "We do not send marketing text messages. We will not text a phone number collected on a form unless that person separately agreed to receive texts.",
      {
        "review": "If Leapstar wants to text session reminders, add a separate, unticked SMS consent box and text parents rather than students under 13."
      }
    ]
  },
  {
    "id": "retention",
    "title": "How long we keep it",
    "blocks": [
      {
        "table": {
          "head": [
            "Information",
            "Kept for"
          ],
          "rows": [
            [
              "Get-notified email",
              "Until you unsubscribe"
            ],
            [
              "Session sign-up details",
              "[Period to be set]"
            ],
            [
              "Student account and attendance",
              "While the account is open, then [period to be set] after it closes or goes unused"
            ],
            [
              "Speaker contact requests",
              "[Period to be set]"
            ],
            [
              "Recordings and transcripts",
              "[Period to be set]"
            ],
            [
              "Form messages",
              "[Period to be set]"
            ]
          ]
        }
      },
      {
        "review": "Set a real period for every row. \"As long as necessary\" with no period is not acceptable under the current children's privacy rule. A common pattern is the end of the program year plus 12 months."
      }
    ]
  },
  {
    "id": "rights",
    "title": "Your choices",
    "blocks": [
      "You can ask us to show you what we hold, correct it, delete it, close an account, hide a student from other students, or withdraw social media consent. A parent or guardian can do all of this for a student under 18.",
      `Email ${site.email}. We may ask a question or two to confirm who you are. Deleting an account removes it from our live systems; copies in backups are overwritten on the backup schedule.`,
      {
        "review": "State a response time Leapstar can actually meet (for example 30 days), and the backup schedule."
      }
    ]
  },
  {
    "id": "security",
    "title": "How we protect it",
    "blocks": [
      "Access to student information is limited to the Leapstar team members who need it. The site is served over an encrypted connection.",
      "No system is perfectly secure. If a breach affects your information we will tell you and, where Texas law requires, the Texas Attorney General.",
      {
        "review": "Describe only measures that are really in place at launch (for example multi-factor sign-in for admin accounts). Avoid adjectives such as \"bank-level\"."
      }
    ]
  },
  {
    "id": "changes",
    "title": "Changes to this policy",
    "blocks": [
      "If we change this policy in a way that matters, we will post the new version here with its date and email account holders before it takes effect. We will ask again before using information you already gave us in a new way."
    ]
  },
  {
    "id": "contact",
    "title": "Questions or complaints",
    "blocks": [
      `Email ${site.email} or call ${site.phone}. You can also contact the Consumer Protection Division of the Texas Attorney General.`
    ]
  }
];

export default function Page() {
  return <LegalDoc kicker="Legal" title="Privacy policy" intro="What we collect, why, who can see it, how long we keep it, and how to change your mind." summary={["We collect only what you type into a form or add to your account.", "We do not sell personal information and we do not use it for advertising.", "A student appears on our website or social media only if the consent box was ticked, and that choice can be changed at any time.", "Speaker contact details are shared with a student only after our team approves a request, and a parent is told.", "You can ask to see, correct or delete your information by emailing us."]} sections={sections} />;
}
