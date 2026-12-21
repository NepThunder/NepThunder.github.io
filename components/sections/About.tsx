"use client";

import { Database, Layers3, Smartphone } from "lucide-react";
import { Reveal } from "./shared";

export function About() {
  return (
    <section id="about" className="scroll-mt-28 px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="relative h-full overflow-hidden rounded-[2.4rem] bg-brand p-7 text-white shadow-xl shadow-blue-600/20 sm:p-10">
            <div className="spin-slow absolute -right-24 -top-24 h-72 w-72 rounded-full border-[34px] border-white/10" aria-hidden="true" />
            <Layers3 className="relative h-10 w-10 text-sun" />
            <p className="font-display relative mt-16 text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl">
              “I measure before I claim.”
            </p>
            <p className="relative mt-6 max-w-md text-lg leading-8 text-blue-100">
              That is the rule behind the streaming numbers, the queue design and most of my
              debugging.
            </p>
            <div className="relative mt-10 flex flex-wrap gap-2">
              {["Real devices", "Honest scope", "Useful software"].map((item) => (
                <span key={item} className="rounded-full bg-white/12 px-4 py-2 text-sm font-black">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <article className="h-full rounded-[2.4rem] border border-line bg-cream p-7 shadow-sm sm:p-10">
            <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-brand">
              <span className="h-2 w-2 rounded-full bg-coral" />
              About
            </p>
            <h2 className="font-display mt-4 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Software engineer, still curious.
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-8 text-muted">
              <p>
                I build Android apps and the backend services behind them. Most of my work is in
                Kotlin, Flutter and Rust.
              </p>
              <p>
                I started programming around 2017 and have dabbled in many languages since, from
                C and Java to Python, Kotlin, Flutter and Rust. The projects I keep returning to
                are the ones I use myself, because daily use finds the rough edges fast.
              </p>
            </div>

            <dl className="mt-9 grid min-w-0 grid-cols-2 gap-3 sm:gap-4">
              <div className="min-w-0 rounded-3xl bg-paper p-4 sm:p-5">
                <dt className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-normal text-muted sm:gap-2 sm:text-xs sm:tracking-wide">
                  <Database className="h-5 w-5 shrink-0 text-brand sm:h-4 sm:w-4" /> Publisher loop
                </dt>
                <dd className="font-display mt-2 text-2xl font-bold leading-tight text-ink sm:text-3xl">1 minute</dd>
              </div>
              <div className="min-w-0 rounded-3xl bg-paper p-4 sm:p-5">
                <dt className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-normal text-muted sm:gap-2 sm:text-xs sm:tracking-wide">
                  <Smartphone className="h-5 w-5 shrink-0 text-brand sm:h-4 sm:w-4" /> Featured apps
                </dt>
                <dd className="font-display mt-2 text-2xl font-bold leading-tight text-ink sm:text-3xl">2 in use</dd>
              </div>
            </dl>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

