"use client";

import type { CSSProperties } from "react";
import { SITE } from "@/data/site";
import { FONTS } from "@/data/fonts";
import { PendulumHero } from "@/components/PendulumHero";

function Header() {
  return (
    <header className="top">
      <a className="mark" href="#hero" aria-label="Lazy Frames home">
        <svg className="frame-mark" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M10 3H3v7m15-7h7v7M3 18v7h7m15-7v7h-7" stroke="currentColor" strokeWidth="3" />
          <path d="M10 10v8h8" stroke="currentColor" strokeWidth="2.5" />
        </svg>
        <span>{SITE.brand}<b>{SITE.brandSub}</b></span>
      </a>
      <button className="talk" type="button" data-pd-nudge>
        {SITE.cta.label}
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </header>
  );
}

export function Site() {
  const { font, tagline, link, questions, answer, answerLink, colors, wipe, speed, tileScale, letters, logo, uppercase } = SITE;
  const hero = { questions, answer, answerLink, colors, wipe, speed, tileScale, letters, logo, uppercase };
  return (
    <main className="page" style={{ "--bg": colors.bg } as CSSProperties}>
      <PendulumHero {...hero} font={FONTS[font].css} tracking={FONTS[font].track} header={<Header />}>
        <span className="tagline">{tagline}</span>
        <span className="site-link pd-help-motion">{link.label}</span>
        <span className="site-link pd-help-static">Design. Edit. Repeat.</span>
      </PendulumHero>
    </main>
  );
}
