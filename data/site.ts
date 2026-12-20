export const SITE = {
  name: "Zaib",
  role: "Product & UI/UX Designer",
  title: "Zaib | Product & UI/UX Designer",
  description:
    "Portfolio of Zaib, a product and UI/UX designer who designs in Figma and builds in React and Next.js.",
  url: "https://zaib-uiux.vercel.app",
  tagline: "God designed the universe, I design screens.",
  credits: "Designed and developed by Zaib © 2026. From Brainwaves to Build Files.",
} as const;

/** The card shown when any page is shared: WhatsApp, X, Instagram, LinkedIn and the rest. */
export const SHARE_IMAGE = {
  url: "/og-zaib-express.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Zaib leaning out of a red train window while a hand passes him chai, beside a yellow station board reading Zaib's Portfolio",
};

/** The three-line station name board, in the order Indian Railways paints it. */
export const STATION_BOARD = {
  hindi: "ज़ैब का पोर्टफ़ोलियो",
  english: "ZAIB'S PORTFOLIO",
  urdu: "زیب کا پورٹ فولیو",
  altitude: "Experience: 1.5+ yrs above sea level",
} as const;

export const ABOUT = {
  heading: "About the undersigned",
  paragraphs: [
    "I'm Zaib, a UI/UX and Product Designer with 1.5+ years of experience and strong opinions about spacing.",
    "The route is always the same: research, information architecture, wireframes, prototypes. Then I skip the handoff meeting and build it myself in React, Next.js and TypeScript.",
  ],
} as const;
