"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { GithubIcon, Reveal } from "./shared";
import { roles } from "./data";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 px-4 pb-8 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.6rem] bg-panel px-6 py-16 text-center text-white shadow-2xl sm:px-10 lg:py-24">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand/45 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-coral/30 blur-3xl" aria-hidden="true" />
          <div className="float-slow absolute left-8 top-8 hidden rotate-[-8deg] rounded-full bg-sun px-4 py-2 text-xs font-black uppercase tracking-wide text-ink sm:block">
            Say hello
          </div>
          <div className="float-slower absolute bottom-10 right-8 hidden rotate-[6deg] rounded-full bg-mint px-4 py-2 text-xs font-black uppercase tracking-wide text-white sm:block">
            Open to roles
          </div>

          <div className="relative mx-auto max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-200">Contact</p>
            <h2 className="font-display text-balance mt-5 text-5xl font-bold leading-[0.95] tracking-[-0.045em] sm:text-7xl">
              Let&apos;s build something people actually use.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              The fastest way to reach me is email. GitHub has the code behind the projects above.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <motion.a
                href="mailto:tekchau21@gmail.com"
                whileHover={{ y: -3, rotate: -0.5 }}
                whileTap={{ scale: 0.97 }}
                className="shine inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-black text-ink shadow-xl"
              >
                <Mail className="h-5 w-5 text-brand" />
                tekchau21@gmail.com
              </motion.a>
              <motion.a
                href="https://github.com/NepThunder"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -3, rotate: 0.5 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 font-black text-white backdrop-blur transition hover:bg-white/15"
              >
                <GithubIcon className="h-5 w-5" />
                NepThunder
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </div>
          </div>
        </div>
      </Reveal>

      <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-2 py-8 text-sm font-semibold text-muted sm:flex-row">
        <p>© Tek Narayan Chaudhary</p>
        <a href="/privacy/" className="font-black text-brand hover:underline">
          Privacy Policy
        </a>
        <p className="flex items-center gap-2">
          Built with Next.js, Motion and Three.js
          <Sparkles className="h-4 w-4 text-brand" />
        </p>
      </footer>
    </section>
  );
}

