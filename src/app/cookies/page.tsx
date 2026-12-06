import type { Metadata } from "next";
import { LegalDoc, type DocSection } from "@/components/pages/LegalDoc";
import { browserStorage, thirdParties } from "@/data/storage";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "Exactly what the Leapstar website stores in your browser and which outside services it contacts.",
};

const sections: DocSection[] = [
  {
    "id": "stored",
    "title": "What this site stores in your browser",
    "blocks": [
      { table: { head: ["Name", "Type", "What it is for", "How long it lasts"], rows: browserStorage.map((s) => [s.name, s.kind, s.purpose, s.lasts]) } },
      "These items stay in your browser. They are needed for the site to work, so there is no switch to turn them off, but you can remove them at any time by signing out or clearing your browser's site data.",
      {
        "review": "This table describes the preview build. When the real sign-in service is connected it will set a sign-in cookie; add it to src/data/storage.ts so it appears here. Never state \"we do not use cookies\" once that exists."
      }
    ]
  },
  {
    "id": "third",
    "title": "Outside services",
    "blocks": [
      thirdParties.length ? { table: { head: ["Service", "What it is for", "What it receives"], rows: thirdParties.map((t) => [t.name, t.purpose, t.data]) } } : "Today, no page on this site contacts an outside service while it loads: no analytics, no advertising pixels, no embedded video players, no chat widgets and no social media buttons. Fonts are served from this site.",
      {
        "review": "Keep this true. Before adding analytics, an embedded video player, a map, a chat widget or a social media pixel, add it to the list in src/data/storage.ts and decide whether consent is needed. The research found that advertising pixels and video embeds that load automatically are the main source of privacy lawsuits against websites; prefer cookieless analytics and click-to-load video."
      }
    ]
  },
  {
    "id": "links",
    "title": "Links to other sites",
    "blocks": [
      "Links to speakers' companies, book pages, LinkedIn and Facebook take you to sites with their own cookies and policies. Nothing is sent to them until you click."
    ]
  },
  {
    "id": "signals",
    "title": "Browser privacy signals",
    "blocks": [
      "This site does not sell or share personal information for advertising, so there is nothing for a Global Privacy Control or Do Not Track signal to switch off."
    ]
  },
  {
    "id": "changes",
    "title": "Changes",
    "blocks": [
      "If what the site stores changes, this page changes with it, with a new date."
    ]
  }
];

export default function Page() {
  return <LegalDoc kicker="Legal" title="Cookie policy" intro="Exactly what this site stores in your browser, and what it does not." summary={["No advertising cookies, no analytics cookies and no tracking pixels.", "Two small items are kept in your browser so the site works. Both are listed below.", "Because nothing here tracks you, there is no cookie banner to click through."]} sections={sections} />;
}
