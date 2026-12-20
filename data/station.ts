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
  "Attention please. Passengers are requested not to center divs on the tracks.",
  "The Zaib Express will shortly arrive on Platform 1.",
  "Unattended layers will be grouped and renamed.",
  "Lorem ipsum is not permitted on railway premises.",
];
