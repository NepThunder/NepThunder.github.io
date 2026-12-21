"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Gauge, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { GithubIcon, CountUp } from "./shared";
import { roles, fadeUp } from "./data";
import { HeroWithBoot } from "../hero/HeroWithBoot";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const reduceMotion = false;

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % roles.length);
    }, 2300);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section id="top" className="noise relative flex flex-col justify-center overflow-hidden pb-16 pt-32 sm:pt-36 lg:min-h-[min(100svh,920px)] lg:pb-20 lg:pt-40">
      <div className="paper-grid absolute inset-0" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        className="absolute -left-24 top-36 h-56 w-56 rounded-full bg-blue-300/30 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, 36, 0], y: [0, -24, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute right-0 top-24 h-72 w-72 rounded-full bg-sun/35 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, -30, 0], y: [0, 28, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div className="min-w-0">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.05}>
            <div className="flex w-full flex-col items-center justify-center gap-2 rounded-[2rem] border border-line bg-cream/75 p-3 text-center text-sm font-bold text-muted shadow-sm backdrop-blur sm:inline-flex sm:w-auto sm:flex-row sm:flex-wrap sm:rounded-full sm:p-1.5 sm:pr-4 sm:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-black uppercase tracking-wide text-white">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                Open to roles
              </span>
              Nepal · Software Engineer
            </div>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.14}
            className="font-display text-balance mt-7 text-[clamp(3.15rem,14vw,7.4rem)] font-bold leading-[0.88] tracking-[-0.065em] text-ink"
          >
            Android apps,
            <span className="block text-brand">measured</span>
            <span className="relative inline-block">
              on real devices.
              <svg
                className="absolute -bottom-3 left-0 w-full text-sun"
                viewBox="0 0 420 24"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M4 16C92 5 210 21 416 8"
                  stroke="currentColor"
                  strokeWidth="9"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.75, ease: "easeOut" }}
                />
              </svg>
            </span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.26}
            className="mt-9 max-w-2xl text-lg leading-8 text-muted sm:text-xl sm:leading-9"
          >
            <p>
              I&apos;m Tek Narayan Chaudhary. I build{" "}
              <span className="relative inline-grid align-bottom font-black text-ink">
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ opacity: 0, y: 12, rotateX: -55 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.34, ease: "easeOut" }}
                  className="col-start-1 row-start-1"
                >
                  {roles[roleIndex]}
                </motion.span>
              </span>{" "}
              with Kotlin, Flutter and Rust, then test them until the numbers hold up.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.38}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#work"
              whileHover={{ y: -3, rotate: -0.5 }}
              whileTap={{ scale: 0.97 }}
              className="shine inline-flex items-center gap-2 rounded-full bg-panel px-6 py-3.5 font-black text-white shadow-xl shadow-slate-900/15"
            >
              See the work
              <ArrowDown className="h-4 w-4" />
            </motion.a>
            <motion.a
              href="https://github.com/NepThunder"
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -3, rotate: 0.5 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-cream/85 px-6 py-3.5 font-black text-ink shadow-sm backdrop-blur transition hover:border-blue-200 hover:text-brand"
            >
              <GithubIcon className="h-5 w-5" />
              GitHub
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
            className="mt-11 grid w-full max-w-2xl grid-cols-[repeat(3,minmax(0,1fr))] divide-x divide-line rounded-3xl border border-line bg-cream/65 px-2 py-5 shadow-sm backdrop-blur"
          >
            <div className="min-w-0 px-2 text-center sm:px-5 sm:text-left">
              <dt className="text-[9px] font-black uppercase tracking-[0.06em] text-muted sm:text-[11px] sm:tracking-[0.14em]">Programming since</dt>
              <dd className="font-display mt-1 whitespace-nowrap text-lg font-bold text-ink sm:text-3xl">
                2017
              </dd>
            </div>
            <div className="min-w-0 px-2 text-center sm:px-5 sm:text-left">
              <dt className="text-[9px] font-black uppercase tracking-[0.06em] text-muted sm:text-[11px] sm:tracking-[0.14em]">GGStream live CPU</dt>
              <dd className="font-display mt-1 whitespace-nowrap text-lg font-bold text-ink sm:text-3xl">
                <CountUp value={39.5} decimals={1} suffix="%" />
              </dd>
            </div>
            <div className="min-w-0 px-2 text-center sm:px-5 sm:text-left">
              <dt className="text-[9px] font-black uppercase tracking-[0.06em] text-muted sm:text-[11px] sm:tracking-[0.14em]">Live memory (PSS)</dt>
              <dd className="font-display mt-1 whitespace-nowrap text-lg font-bold text-ink sm:text-3xl">
                <CountUp value={33.9} decimals={1} suffix=" MB" />
              </dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 42, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full min-w-0 max-w-[620px]"
        >
          <div className="absolute -inset-5 rotate-3 rounded-[3rem] bg-sun/55" aria-hidden="true" />
          <div className="card-shadow relative overflow-hidden rounded-[2.6rem] border border-white/80 bg-gradient-to-br from-white via-blue-50 to-amber-50">
            <div className="flex items-center justify-between border-b border-line/80 px-5 py-4 sm:px-7">
              <div className="flex gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-coral" />
                <span className="h-3 w-3 rounded-full bg-sun" />
                <span className="h-3 w-3 rounded-full bg-mint" />
              </div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-muted">
                Move your cursor
              </p>
              <Sparkles className="h-5 w-5 text-brand" />
            </div>

            <div className="relative h-[430px] sm:h-[540px]">
              <HeroWithBoot />

              <motion.div
                className="float-slow absolute left-4 top-8 rounded-2xl border border-line bg-cream/88 px-4 py-3 shadow-xl backdrop-blur sm:left-7"
                style={{ "--rotate": "-4deg" } as React.CSSProperties}
              >
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-muted">
                  <Gauge className="h-4 w-4 text-brand" /> Live test
                </p>
                <p className="font-display mt-1 text-xl font-bold text-ink">39.5% CPU</p>
              </motion.div>

              <motion.div
                className="float-slower absolute bottom-10 right-4 rounded-2xl border border-white bg-panel/92 px-4 py-3 text-white shadow-xl backdrop-blur sm:right-7"
                style={{ "--rotate": "3deg" } as React.CSSProperties}
              >
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-blue-200">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-coral" /> RTMP stream
                </p>
                <p className="font-display mt-1 text-xl font-bold">33.9 MB PSS</p>
              </motion.div>

              <div className="absolute bottom-5 left-5 hidden rotate-[-5deg] rounded-full bg-sun px-4 py-2 text-xs font-black uppercase tracking-wide text-ink shadow-lg sm:block">
                Kotlin + Rust
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

