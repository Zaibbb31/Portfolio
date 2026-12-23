export interface Platform {
  no: 1 | 2 | 3;
  name: string;
  train: string;
  status: string;
  href: string;
}

/** Each link jumps to that platform further down the journey. */
export const PLATFORMS: Platform[] = [
  { no: 1, name: "Projects", train: "Zaib Express", status: "Arriving", href: "#platform-1" },
  { no: 2, name: "Contact Details", train: "Dak Mail", status: "On time", href: "#platform-2" },
  { no: 3, name: "Tech Stack", train: "Goods Special", status: "On time", href: "#platform-3" },
];

export const ANNOUNCEMENTS = [
  "Attention please. Keep your luggage close, and your main button closer.",
  "The Zaib Express will shortly arrive on Platform 1.",
  "If you see an unattended layer, please name it.",
  "If a sign confuses you, the sign is wrong, not you.",
];
