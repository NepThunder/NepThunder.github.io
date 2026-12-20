"use client";

import { MotionConfig } from "motion/react";
import { About } from "./sections/About";
import { ConsentBanner } from "./sections/ConsentBanner";
import { Contact } from "./sections/Contact";
import { Experience } from "./sections/Experience";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { SkillMarquee } from "./sections/SkillMarquee";
import { Skills } from "./sections/Skills";
import { Work } from "./sections/Work";

export default function Portfolio() {
  return (
    <MotionConfig reducedMotion="never">
      <a
        href="#work"
        className="sr-only z-[60] rounded-full bg-panel px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to work
      </a>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <SkillMarquee />
        <Work />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <ConsentBanner />
    </MotionConfig>
  );
}
