export interface Platform {
  no: 1 | 2 | 3;
  name: string;
  train: string;
  status: string;
  href: string;
}

/** Links lead to Express Mode until each platform is built. */
export const PLATFORMS: Platform[] = [
  { no: 1, name: "Projects", train: "Zaib Express", status: "Arriving", href: "/express#projects" },
  { no: 2, name: "Contact Details", train: "Dak Mail", status: "On time", href: "/express#contact" },
  { no: 3, name: "Tech Stack", train: "Goods Special", status: "On time", href: "/express#stack" },
];

export const ANNOUNCEMENTS = [
  "Attention please. Passengers are requested not to center divs on the tracks.",
  "The 12345 Zaib Express will shortly arrive on Platform 1.",
  "Unattended layers will be grouped and renamed.",
  "Lorem ipsum is not permitted on railway premises.",
];
