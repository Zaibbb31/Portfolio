import { DOCONLINE, LEXORA, PAYTM, SETTLR } from "./caseStudies";
import { w, type Figure, type Stop } from "./work";

export type ProjectClass = "case-study" | "ui-screens";

export interface Project {
  slug: string;
  coach: string;
  class: ProjectClass;
  title: string;
  outcome: string;
  /** Longer title and opening for the project's own page. The list keeps the short ones. */
  headline?: string;
  intro?: string;
  tags: string[];
  note?: string;
  facts: { label: string; value: string }[];
  links?: { label: string; href: string }[];
  hero: Figure;
  /** The main projects: a jump list on their page and a bigger row in the list. */
  featured?: boolean;
  stops: Stop[];
}

export const PROJECTS: Project[] = [
  {
    slug: "lexora",
    coach: "S1 / 12345",
    class: "case-study",
    title: "Lexora",
    outcome:
      "End-to-end legal support for banking, loan settlement, trademark, cyber law and compliance, redesigned into a seamless mobile experience.",
    headline: "A better way to experience legal help.",
    intro:
      "Lexora gives people a free place to ask legal questions, and one desk to follow their case without chasing updates. This is how I got there, what I traded away and what I would still fix.",
    tags: ["LegalTech", "UI/UX Design", "Mobile App", "Case Study"],
    note: "Inspired by a personal connection to the legal world. Actual UI screens not displayed due to NDA.",
    facts: [
      { label: "Role", value: "Product Designer & UX Researcher" },
      { label: "Type", value: "LegalTech · Product Design Case Study" },
      { label: "Platform", value: "Mobile App (iOS & Android)" },
    ],
    hero: w("lexora/hero", 1586, 992, "Lexora welcome screen on a phone, reading Your Legal Partner, Simplified"),
    featured: true,
    stops: LEXORA,
  },
  {
    slug: "paytm-rewards",
    coach: "S2 / 12345",
    class: "case-study",
    title: "Paytm Rewards",
    outcome:
      "Turning generic scratch cards into goal-oriented rewards users care to earn, through choice architecture.",
    headline: "Making UPI rewards worth earning",
    intro:
      "What if the reward after a UPI payment was one users chose, and every payment moved them closer to it? A concept for Paytm (or any UPI app) to turn scratch cards into something worth coming back for.",
    tags: ["Fintech", "Product Strategy", "UX Research", "Gamification"],
    note: "Self-initiated concept. Not affiliated with Paytm.",
    facts: [
      { label: "Role", value: "Product design & research" },
      { label: "Type", value: "Self-initiated concept" },
      { label: "Platform", value: "Paytm UPI" },
    ],
    hero: w("paytm/hero", 1024, 591, "Paytm UPI payment success screen"),
    featured: true,
    stops: PAYTM,
  },
  {
    slug: "doconline-mobile-app",
    coach: "S3 / 12345",
    class: "case-study",
    title: "DocOnline Mobile App",
    outcome:
      "Healthcare redesigned to simplify appointments, health tracking, medical access and symptom discovery.",
    headline: "UX/UI Redesign",
    intro:
      "A UX/UI redesign focused on making healthcare access simpler, faster, and more intuitive.",
    tags: ["Assessment for Freelance Proposal", "Healthcare", "UI/UX Design", "Mobile App", "Information Architecture"],
    note: "Assessment for a freelance proposal.",
    facts: [
      { label: "Role", value: "UI/UX Designer" },
      { label: "Product Type", value: "Mobile App Redesign · Proposal Assessment" },
      { label: "Platform", value: "Mobile App" },
      { label: "Deliverables", value: "Design System, UI/UX, Front-End Architecture" },
      { label: "Client", value: "DocOnline" },
      { label: "Timeline", value: "Aug 2026" },
      { label: "Year", value: "Aug 27, 2026" },
    ],
    hero: w("doconline/hero", 1600, 1195, "DocOnline mobile app redesign"),
    stops: DOCONLINE,
  },
  {
    slug: "ux-teardowns",
    coach: "GS1 / 12345",
    class: "ui-screens",
    title: "UX Teardowns",
    outcome: "Eight everyday Indian apps, audited and redesigned one screen at a time.",
    tags: ["UI/UX", "Teardowns", "Redesign"],
    note: "Independent redesigns. Not affiliated with any of these companies.",
    facts: [
      { label: "Role", value: "Product Designer" },
      { label: "Platform", value: "Mobile" },
      { label: "Screens", value: "8" },
    ],
    hero: w("teardowns/hero", 1600, 1195, "UX teardowns and redesigns cover"),
    stops: [
      {
        title: "Eight screens, taken apart",
        body: ["Each board shows the original, what gets in the way, and what I would do instead."],
        figures: [
          w("teardowns/irctc", 1080, 1350, "IRCTC train search redesign", "IRCTC: search by train name or number"),
          w("teardowns/railone", 1080, 1350, "RailOne route search redesign", "RailOne: frequent routes in one tap"),
          w("teardowns/airtel", 1080, 1350, "Airtel Thanks plan dashboard redesign", "Airtel: plan status at a glance"),
          w("teardowns/gmail", 1080, 1350, "Gmail spam review redesign", "Gmail: spam, sorted by risk"),
          w("teardowns/instagram", 1080, 1350, "Instagram reel sharing redesign", "Instagram: share from a list, not a grid"),
          w("teardowns/paytm", 1080, 1350, "Paytm balance and history redesign", "Paytm: balances before banners"),
          w("teardowns/spotify", 1080, 1350, "Spotify liked songs redesign", "Spotify: liked songs you can search"),
          w("teardowns/whatsapp", 1080, 1350, "WhatsApp media view redesign", "WhatsApp: media by time and type"),
        ],
      },
    ],
  },
  {
    slug: "settlr",
    coach: "GS2 / 12345",
    class: "ui-screens",
    title: "Settlr",
    outcome:
      "Helping people take control of their debt through clear loan insights, financial education and accessible legal support.",
    headline: "Smarter Loan Management & Debt Settlement",
    intro:
      "Helping people take control of their debt through clear loan insights, financial education, and accessible legal support.",
    tags: ["Figma", "Fintech", "UX Research"],
    note: "Independent concept project.",
    facts: [
      { label: "Role", value: "UI/UX Designer" },
      { label: "Product Type", value: "Fintech · Loan Management App" },
      { label: "Platform", value: "Mobile App · Responsive Web" },
      { label: "Deliverables", value: "UX Research, UI/UX Design, Prototyping, Design System" },
      { label: "Project Type", value: "Independent Concept Project" },
      { label: "Timeline", value: "2026" },
      { label: "Year", value: "2026" },
    ],
    links: [{ label: "View on Behance", href: "https://www.behance.net/gallery/257455215/Settlr" }],
    hero: w("settlr/hero", 1586, 992, "Settlr loan management app"),
    stops: SETTLR,
  },
];

export const CLASS_LABEL: Record<ProjectClass, { berth: string; label: string }> = {
  "case-study": { berth: "Reserved", label: "Case Studies" },
  "ui-screens": { berth: "Unreserved", label: "UI Screens" },
};

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
