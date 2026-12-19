export type ProjectClass = "case-study" | "ui-screens";

export interface Figure {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

/** One stop on the route map of a case study. */
export interface Stop {
  title: string;
  body: string[];
  points?: string[];
  figures?: Figure[];
}

export interface Project {
  slug: string;
  coach: string;
  class: ProjectClass;
  title: string;
  outcome: string;
  tags: string[];
  note?: string;
  facts: { label: string; value: string }[];
  links?: { label: string; href: string }[];
  hero: Figure;
  stops: Stop[];
}

const w = (path: string, width: number, height: number, alt: string, caption?: string): Figure => ({
  src: `/work/${path}.webp`,
  width,
  height,
  alt,
  caption,
});

export const PROJECTS: Project[] = [
  {
    slug: "lexora",
    coach: "S1 / 12345",
    class: "case-study",
    title: "Lexora",
    outcome:
      "End-to-end legal support for banking, loan settlement, trademark, cyber law and compliance, redesigned into a seamless mobile experience.",
    tags: ["LegalTech", "UI/UX Design", "Mobile App", "Case Study"],
    note: "Actual UI screens not displayed due to NDA.",
    facts: [
      { label: "Role", value: "Product Designer & UX Researcher" },
      { label: "Platform", value: "Mobile app, iOS & Android" },
      { label: "Type", value: "LegalTech product design" },
    ],
    hero: w("lexora/hero", 1586, 992, "Lexora welcome screen on a phone, reading Your Legal Partner, Simplified"),
    stops: [
      {
        title: "People avoid lawyers until it is too late",
        body: [
          "Legal help is expensive, and it speaks a language nobody else does. So people wait.",
          "Those who do hire someone then chase documents, messages and updates across scattered channels, and still can't say what happens next.",
        ],
      },
      {
        title: "Ask, learn, manage",
        body: ["Lexora joins two experiences: an open community for questions, and a private desk for active cases."],
        points: [
          "Ask: a free space to raise a legal question without upfront fees.",
          "Learn: real situations and verified answers shared by others.",
          "Manage: documents, your lawyer and the timeline in one place.",
        ],
      },
      {
        title: "Three screens carry the idea",
        body: ["Each one removes a specific hesitation, from the first question to the final resolution."],
        figures: [
          w("lexora/ask-community", 1000, 1250, "Ask community screen with questions from other users", "Ask community"),
          w("lexora/case-desk", 1000, 1250, "Case desk screen with files, messages and case log", "Case desk"),
          w("lexora/case-status", 1000, 1250, "Case status timeline from filing to resolution", "Case status history"),
        ],
      },
      {
        title: "What I would measure",
        body: ["These are hypotheses, not results."],
        points: [
          "Do people feel comfortable asking a legal question?",
          "Can clients tell where their case stands without calling?",
          "Do manual follow-ups go down?",
        ],
      },
    ],
  },
  {
    slug: "paytm-rewards",
    coach: "S2 / 12345",
    class: "case-study",
    title: "Paytm Rewards",
    outcome:
      "Turning generic scratch cards into goal-oriented rewards users care to earn, through choice architecture.",
    tags: ["Fintech", "Product Strategy", "UX Research", "Gamification"],
    note: "Self-initiated concept. Not affiliated with Paytm.",
    facts: [
      { label: "Role", value: "Product design & research" },
      { label: "Platform", value: "Paytm UPI" },
      { label: "Type", value: "Self-initiated concept" },
    ],
    hero: w("paytm/hero", 1024, 591, "Paytm UPI payment success screen"),
    stops: [
      {
        title: "Random rewards make people stop caring",
        body: [
          "Shriram pays ₹500 at his kirana store and wins a scratch card. Inside: a jewellery coupon with a ₹3,999 minimum, from a brand he doesn't shop with.",
          "After enough misses he stops opening the cards, and has no particular reason to choose Paytm next time.",
        ],
      },
      {
        title: "Let people pick the prize",
        body: ["The reward is never random. Complexity is added only after the simple version earns it."],
        points: [
          "Choose: after one eligible payment, pick a reward that is ready to claim.",
          "Build: pick the next reward, then unlock it over two payments.",
          "Play: later, test category choice and progress that varies by payment.",
        ],
        figures: [
          w("paytm/strategy-1", 596, 409, "Shriram picks headphones as his reward", "Choose: he picks headphones"),
          w("paytm/strategy-2", 596, 409, "Shriram enjoying his headphones", "They arrive, and get used"),
          w("paytm/strategy-3", 596, 409, "A first payment gets the next reward partway", "Build: halfway there"),
          w("paytm/strategy-4", 596, 409, "Shriram paying at a cafe", "The café counts too"),
          w("paytm/strategy-5", 596, 409, "Everyday payments moving him to the next reward", "Play: payments add up"),
          w("paytm/strategy-6", 596, 409, "Shriram choosing reward categories", "He sets the categories"),
        ],
      },
      {
        title: "The loop I would test",
        body: [
          "A reminder on Home, a payment he already meant to make, visible progress, then a new goal. The reminder should prompt, not pressure.",
        ],
      },
      {
        title: "What I would measure",
        body: ["These are hypotheses, tested against the current scratch-card flow."],
        points: [
          "Repeat payments, and D7 / D14 retention.",
          "Whether people choose a reward, then use it.",
          "Guardrail: rewards must never slow down paying.",
        ],
      },
    ],
  },
  {
    slug: "doconline-mobile-app",
    coach: "S3 / 12345",
    class: "case-study",
    title: "DocOnline Mobile App",
    outcome:
      "Healthcare redesigned to simplify appointments, health tracking, medical access and symptom discovery.",
    tags: ["Healthcare", "UI/UX", "Mobile App"],
    note: "Assessment for a freelance proposal.",
    facts: [
      { label: "Role", value: "UI/UX Designer" },
      { label: "Platform", value: "Mobile app" },
      { label: "Type", value: "Redesign, proposal assessment" },
    ],
    hero: w("doconline/hero", 1600, 1195, "DocOnline mobile app redesign"),
    stops: [
      {
        title: "Too many features, no clear first move",
        body: [
          "The app does a lot. The job was to help people find the important health action quickly, without wading through promotions to reach it.",
        ],
      },
      {
        title: "A home screen that starts with the action",
        body: ["Appointments move to the top, vitals and records are consolidated, and low-priority promotions step back."],
        figures: [w("doconline/home", 1080, 1350, "Before and after of the DocOnline home screen", "Home and appointments")],
      },
      {
        title: "Symptoms you can tap, progress you can read",
        body: ["Symptom discovery becomes quick-access chips, and scattered health metrics become one daily dashboard."],
        figures: [w("doconline/symptoms", 1080, 1350, "Before and after of symptom discovery and daily progress", "Symptoms and daily progress")],
      },
    ],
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
    tags: ["Figma", "Fintech", "UX Research"],
    note: "Independent concept project.",
    facts: [
      { label: "Role", value: "UI/UX Designer" },
      { label: "Platform", value: "Mobile app, responsive web" },
      { label: "Type", value: "Independent concept" },
    ],
    links: [{ label: "View on Behance", href: "https://www.behance.net/gallery/257455215/Settlr" }],
    hero: w("settlr/hero", 1586, 992, "Settlr loan management app"),
    stops: [
      {
        title: "Debt is hard. Not knowing is harder",
        body: [
          "When people struggle with debt, repayment is only half of it. The rest is uncertainty: what they owe, what their options are, and what to do next.",
          "Settlr puts loan tracking, financial education and a route to legal help in one place.",
        ],
        figures: [
          w("settlr/screen-1", 1400, 933, "Settlr app screens", "Loans, in plain numbers"),
          w("settlr/flowchart", 1400, 1120, "Settlr user flow chart", "The whole flow"),
        ],
      },
    ],
  },
  {
    slug: "zero-friction-lab",
    coach: "GS3 / 12345",
    class: "ui-screens",
    title: "Zero Friction Lab",
    outcome: "Brand, interface and website for a digital systems and AI automation studio.",
    tags: ["AI Automation", "Product Design", "Systems"],
    facts: [
      { label: "Role", value: "Product Designer & Design Engineer" },
      { label: "Platform", value: "Responsive web" },
      { label: "Type", value: "Studio website" },
    ],
    links: [{ label: "Visit the live site", href: "https://www.zerofrictionlab.com/" }],
    hero: w("zero-friction-lab/hero", 1600, 800, "Zero Friction Lab website in a workspace"),
    stops: [
      {
        title: "Practise what the name preaches",
        body: ["The studio sells simplicity, so the site had to be simple: one clear path from what they do to getting in touch."],
        figures: [w("zero-friction-lab/site", 1400, 700, "Zero Friction Lab website on display", "The site")],
      },
    ],
  },
];

export const CLASS_LABEL: Record<ProjectClass, { berth: string; label: string }> = {
  "case-study": { berth: "Reserved", label: "Case Studies" },
  "ui-screens": { berth: "Unreserved", label: "UI Screens" },
};

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
