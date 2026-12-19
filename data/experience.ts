export interface Experience {
  company: string;
  role: string;
  period: string;
  noticeNo: string;
  points: string[];
}

export const EXPERIENCE: Experience[] = [
  {
    company: "AMA Legal Solutions",
    role: "UX/UI Designer",
    period: "Sept 2025 – Present",
    noticeNo: "ZR/UX/02",
    points: [
      "Designed AMA Connect, a pro bono legal aid app, and the legal-tech SaaS platforms LegalRecovery and WillDrafting: case management, real-time tracking and consultation workflows.",
      "Led end-to-end UI/UX across web and mobile: research, flows, wireframes and hi-fi prototypes.",
      "Translated Figma design systems into responsive, accessible front-end.",
      "Architected and deployed 10+ custom Shopify stores.",
      "Created marketing creatives that drove 12,000+ additional page views.",
    ],
  },
  {
    company: "DroDro",
    role: "UX/UI Designer",
    period: "April 2025 – Aug 2025",
    noticeNo: "ZR/UX/01",
    points: [
      "Owned end-to-end UX/UI from scratch for the website and mobile app.",
      "Designed a two-sided marketplace connecting clients with creative professionals for weddings and events, including vendor onboarding.",
      "Established scalable design patterns and a unified design system for web and mobile.",
    ],
  },
];
