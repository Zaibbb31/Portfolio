export interface Figure {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  /** Text under the caption, and the callouts that point at parts of the picture. */
  text?: string;
  notes?: { title: string; text: string }[];
}

export interface Card {
  title: string;
  text: string;
  tag?: string;
}

/** A titled block inside a stop. Everything in it is optional and shows in this order. */
export interface Part {
  title?: string;
  tag?: string;
  body?: string[];
  points?: string[];
  cards?: Card[];
  figures?: Figure[];
  /** Phone screens are tall, so they sit in narrower columns. */
  phones?: boolean;
  quote?: string;
  table?: { head: string[]; rows: string[][] };
  after?: string[];
}

/** One stop on the route map of a case study. */
export interface Stop extends Omit<Part, "title" | "tag"> {
  title: string;
  /** Why this part is the way it is, in a line or two. Printed first, so skimming the page still tells the story. */
  thinking?: string;
  parts?: Part[];
}

export const w = (path: string, width: number, height: number, alt: string, caption?: string, text?: string, notes?: Figure["notes"]): Figure => ({
  src: `/work/${path}.webp`,
  width,
  height,
  alt,
  caption,
  text,
  notes,
});
