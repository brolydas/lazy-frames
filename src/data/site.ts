import type { PendulumOptions } from "@/lib/pendulum/engine";
import type { FontKey } from "@/data/fonts";

/**
 * Your hero. Change the words, links and colours here; everything on the page follows.
 *
 * questions: each one can link somewhere while it's showing (a page, a product, a booking form).
 *            Keep them short: two to four words fit best.
 * answer:    what the cord turns every question into. answerLink is where the headline goes then.
 * colors:    bg = the page, ink = the question, paper = the answer, tile = the tile,
 *            bg2 = the second background the cord reveals when wipe is true.
 * letters / logo: the tile shows your logo (a square PNG or SVG with a see-through background,
 *            put it in public/) or up to three letters. With neither, a simple orbit mark.
 */
export type Site = PendulumOptions & {
  title: string;
  description: string;
  brand: string;
  brandSub: string;
  cta: { label: string; href: string };
  tagline: string;
  link: { label: string; href: string };
  font: FontKey;
};

export const SITE: Site = {
  title: "Lazy Frames — Design. Edit. Repeat.",
  description: "Design, video editing and motion. Big ideas, sharp cuts, and frames worth watching. We got you.",

  brand: "lazy",
  brandSub: "frames",
  cta: { label: "Give it a swing", href: "#hero" },

  questions: [
    "Need a design?",
    "Need an edit?",
    "Need branding?",
    "Need motion?",
  ],
  answer: "We got you.",
  answerLink: "#hero",

  tagline: "Design · Video editing · Motion",
  link: { label: "Grab the tile. Set ideas in motion.", href: "#hero" },

  colors: { bg: "#140129", ink: "#140129", paper: "#caff61", tile: "#caff61", bg2: "#caff61" },
  wipe: true,
  font: "archivo",
  uppercase: true,
  letters: "LF",
  logo: "",
  speed: 1,
  tileScale: 1,
};
