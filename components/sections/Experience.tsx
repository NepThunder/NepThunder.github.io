"use client";

import { Check, GraduationCap, MapPin, Play } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";
import { roles } from "./data";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-28 bg-cream/55 px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Experience"
          title="Real work, clearly scoped."
          copy="Contract work, personal products and open-source habits. No inflated titles."
        />

        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <article className="relative h-full overflow-hidden rounded-[2rem] border border-line bg-cream p-6 shadow-sm sm:p-9">
              <div className="absolute right-0 top-0 h-36 w-36 rounded-bl-[4rem] bg-blue-50" aria-hidden="true" />
              <div className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-brand px-4 py-1.5 text-xs font-black uppercase tracking-wide text-white">
                    Jul to Sep 2024
                  </span>
                  <span className="rounded-full bg-sun px-4 py-1.5 text-xs font-black uppercase tracking-wide text-ink">
                    Contract
                  </span>
                </div>
                <h3 className="font-display mt-6 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Android Developer, Nutraclan
                </h3>
                <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
                  I was the only developer on the Android side of an AI nutrition app built with
                  Flutter, working alongside a separate backend developer.
                </p>

                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    "Moved Firebase to a project under the client's own account",
                    "Replaced a discontinued dependency that was crashing the app",
                    "Worked through closed testing and Google Play release steps",
                    "Coordinated release signing recovery with the client",
                  ].map((item) => (
                    <li key={item} className="flex gap-3 rounded-2xl bg-paper p-4 leading-6 text-muted">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          <div className="grid gap-6">
            <Reveal delay={0.08}>
              <article className="rounded-[2rem] bg-panel p-6 text-white shadow-xl sm:p-8">
                <GraduationCap className="h-9 w-9 text-sun" />
                <p className="mt-6 text-xs font-black uppercase tracking-[0.18em] text-blue-200">
                  Education · 2024
                </p>
                <h3 className="font-display mt-3 text-2xl font-bold leading-tight">
                  Information Science and Engineering
                </h3>
                <p className="mt-3 leading-7 text-slate-300">
                  Atria Institute of Technology, Bengaluru.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.16}>
              <article className="rounded-[2rem] border border-line bg-sun p-6 text-ink shadow-sm sm:p-8">
                <MapPin className="h-9 w-9" />
                <p className="mt-6 text-xs font-black uppercase tracking-[0.18em]">Based in Nepal</p>
                <h3 className="font-display mt-3 text-2xl font-bold leading-tight">
                  Open to software engineering roles.
                </h3>
                <p className="mt-3 leading-7 text-ink/70">
                  Android, Flutter, Rust and the services behind them.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

