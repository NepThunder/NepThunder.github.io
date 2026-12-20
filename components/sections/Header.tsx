"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, ChevronRight, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { skills } from "./data";

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setDark(document.documentElement.dataset.theme === "dark");
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {}
    setDark(!dark);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      title={dark ? "Light theme" : "Dark theme"}
      className="theme-toggle relative h-11 w-[4.25rem] shrink-0 overflow-hidden rounded-full border border-line bg-gradient-to-r from-sky-200 via-amber-100 to-indigo-950 shadow-inner transition active:scale-95"
    >
      <Sun className="theme-sun absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-600" aria-hidden="true" />
      <Moon className="theme-moon absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-100" aria-hidden="true" />
      <span className="theme-toggle-knob absolute left-1 top-1 grid h-9 w-9 place-items-center rounded-full bg-white shadow-lg">
        <span className="relative grid h-5 w-5 place-items-center">
          <Sun className="theme-sun absolute h-5 w-5 text-amber-500" aria-hidden="true" />
          <Moon className="theme-moon absolute h-5 w-5 text-indigo-600" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  const links = [
    ["Work", "#work"],
    ["Experience", "#experience"],
    ["Skills", "#skills"],
    ["About", "#about"],
  ] as const;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        className="h-1 origin-left bg-gradient-to-r from-brand via-violet to-coral"
        style={{ scaleX: progress }}
      />
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between rounded-full border border-white/70 bg-cream/82 px-4 py-3 shadow-[0_12px_40px_rgba(17,24,39,0.09)] backdrop-blur-xl sm:px-5"
        >
          <a href="#top" className="group flex items-center gap-3" aria-label="Tek Narayan Chaudhary home">
            <span className="font-display grid h-10 w-10 place-items-center rounded-full bg-panel text-sm font-bold text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
              TN
            </span>
            <span className="leading-tight">
              <span className="font-display block text-sm font-bold tracking-tight text-ink">
                Tek Narayan
              </span>
              <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
                NepThunder
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-full px-4 py-2 text-sm font-bold text-muted transition hover:bg-blue-50 hover:text-ink"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="mailto:tekchau21@gmail.com"
              className="shine hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-black text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-brand-dark sm:inline-flex"
            >
              Let&apos;s connect
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-cream text-ink md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              className="mt-2 rounded-3xl border border-line bg-cream p-3 shadow-xl md:hidden"
            >
              {links.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 font-bold text-ink hover:bg-blue-50"
                >
                  {label}
                  <ChevronRight className="h-4 w-4 text-muted" />
                </a>
              ))}
              <a
                href="mailto:tekchau21@gmail.com"
                className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-brand px-4 py-3 font-black text-white"
              >
                Let&apos;s connect <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}

