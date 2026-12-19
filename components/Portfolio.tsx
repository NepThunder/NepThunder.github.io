"use client";

import dynamic from "next/dynamic";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  CalendarClock,
  Check,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Gauge,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Moon,
  Play,
  Rocket,
  Server,
  Smartphone,
  Sparkles,
  Sun,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { PrototypeApp, PrototypeScreen } from "./InteractivePrototype";

const InteractivePrototype = dynamic(
  () => import("./InteractivePrototype").then((mod) => mod.InteractivePrototype),
  {
    ssr: false,
    loading: () => (
      <div className="mb-6 grid min-h-[560px] place-items-center rounded-[2rem] bg-panel text-white" aria-label="Loading interactive prototype">
        <div className="h-64 w-32 animate-pulse rounded-[2rem] border-8 border-white/20 bg-white/10" />
      </div>
    ),
  },
);

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center" aria-label="Loading 3D scene">
      <div className="relative h-64 w-32 animate-pulse rounded-[2rem] border-8 border-panel bg-blue-50 shadow-2xl">
        <div className="absolute left-1/2 top-3 h-2 w-2 -translate-x-1/2 rounded-full bg-panel" />
        <div className="absolute inset-x-4 top-12 h-16 rounded-2xl bg-brand" />
        <div className="absolute inset-x-4 top-36 h-3 rounded-full bg-blue-200" />
        <div className="absolute inset-x-4 top-44 h-3 w-2/3 rounded-full bg-blue-200" />
      </div>
    </div>
  ),
});


function GithubIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const roles = ["Android apps", "Flutter products", "Rust cores", "backend services"];

const skills = [
  { name: "Kotlin", icon: "/icons/kotlin.svg" },
  { name: "Flutter", icon: "/icons/flutter.svg" },
  { name: "Rust", icon: "/icons/rust.svg" },
  { name: "Jetpack Compose", icon: "/icons/jetpack-compose.svg" },
  { name: "MediaCodec", icon: "/icons/android.svg" },
  { name: "Node.js", icon: "/icons/nodejs.svg" },
  { name: "TypeScript", icon: "/icons/typescript.svg" },
  { name: "PostgreSQL", icon: "/icons/postgresql.svg" },
  { name: "Firebase", icon: "/icons/firebase.svg" },
  { name: "Python", icon: "/icons/python.svg" },
  { name: "LangChain", icon: "/icons/langchain.svg" },
  { name: "Oracle Cloud", icon: "/icons/oracle.svg" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`min-w-0 ${className ?? ""}`}
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </motion.div>
  );
}

function CountUp({
  value,
  decimals = 0,
  suffix = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const reduceMotion = false;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frame = 0;

    if (reduceMotion) {
      frame = requestAnimationFrame(() => setDisplay(value));
      return () => cancelAnimationFrame(frame);
    }

    const start = performance.now() + 450;
    const duration = 1300;

    const tick = (now: number) => {
      const progress = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion, value]);

  return (
    <span>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <Reveal>
      <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-brand">
            <span className="h-2 w-2 rounded-full bg-coral" />
            {eyebrow}
          </p>
          <h2 className="font-display max-w-3xl text-4xl font-bold leading-[0.98] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl">
            {title}
          </h2>
        </div>
        {copy ? <p className="max-w-md text-base leading-7 text-muted">{copy}</p> : null}
      </div>
    </Reveal>
  );
}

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

function Header() {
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

function Hero() {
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
    <section id="top" className="noise relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:min-h-screen lg:pb-20 lg:pt-40">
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
              <dt className="text-[9px] font-black uppercase tracking-[0.06em] text-muted sm:text-[11px] sm:tracking-[0.14em]">Programming</dt>
              <dd className="font-display mt-1 whitespace-nowrap text-lg font-bold text-ink sm:text-3xl">
                <CountUp value={9} suffix=" yrs" />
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
              <HeroScene />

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

function SkillMarquee() {
  const repeated = [...skills, ...skills];
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 90, damping: 28, mass: 0.35 });
  const x = useMotionValue(0);
  const direction = useRef(-1);

  useAnimationFrame((_, delta) => {


    const velocity = smoothVelocity.get();
    if (velocity > 8) direction.current = -1;
    if (velocity < -8) direction.current = 1;

    const speed = 2.2 + Math.min(Math.abs(velocity) / 90, 8);
    const next = x.get() + direction.current * speed * (delta / 1000);
    x.set((((next % 50) + 50) % 50) - 50);
  });

  return (
    <section
      aria-label="Core skills"
      className="relative -ml-[1%] w-[102%] -rotate-1 overflow-hidden bg-panel py-4 text-white shadow-xl"
    >
      <div className="flex overflow-hidden">
        <motion.div className="flex shrink-0 items-center gap-8 pr-8 will-change-transform" style={{ x: useTransform(x, (value) => `${value}%`) }}>
          {repeated.map((skill, index) => (
            <span key={`${skill.name}-${index}`} className="flex items-center gap-3 whitespace-nowrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={skill.icon} alt="" className="h-6 w-6" loading="lazy" />
              <span className="font-display text-lg font-bold tracking-tight">{skill.name}</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={`group relative min-w-0 overflow-hidden rounded-[2rem] border border-line bg-cream shadow-[0_18px_55px_rgba(17,24,39,0.08)] ${className}`}
    >
      {children}
    </motion.article>
  );
}

function TagList({ tags, dark = false }: { tags: string[]; dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {tags.map((tag) => (
        <li
          key={tag}
          className={`rounded-full px-3 py-1.5 text-xs font-black ${
            dark ? "bg-white/10 text-blue-100" : "bg-blue-50 text-brand-dark"
          }`}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function Work() {
  const bars = [38, 62, 48, 84, 56, 96, 70, 44, 78, 58, 90, 66, 52, 82, 46, 74];
  const [prototypeApp, setPrototypeApp] = useState<PrototypeApp>("ggstream");
  const [requestedScreen, setRequestedScreen] = useState<{
    screen: PrototypeScreen;
    nonce: number;
  } | null>(null);

  const openPrototype = (app: PrototypeApp, screen: PrototypeScreen) => {
    setPrototypeApp(app);
    setRequestedScreen({ screen, nonce: Date.now() });
    requestAnimationFrame(() => {
      document.getElementById("prototype")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "center",
      });
    });
  };

  return (
    <section id="work" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Selected work"
          title="Built, used and measured."
          copy="Two products carry the story. One streams games from Android. The other runs a publishing queue every day."
        />

        <InteractivePrototype
          app={prototypeApp}
          onAppChange={setPrototypeApp}
          requestedScreen={requestedScreen}
          onScreenSelect={(screen) => setRequestedScreen({ screen, nonce: Date.now() })}
          onOpenApp={(app) =>
            openPrototype(app, app === "ggstream" ? "gg-ready" : "post-create")
          }
        />

        <div className="grid min-w-0 gap-6 lg:grid-cols-2">
          <Reveal>
            <ProjectCard className="h-full">
              <div className="relative overflow-hidden bg-panel p-6 text-white sm:p-8">
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/45 blur-3xl" />
                <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-violet/35 blur-3xl" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-blue-200">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-coral" />
                      Open-source streaming and recording app
                    </p>
                    <h3 className="font-display mt-3 text-4xl font-bold tracking-tight sm:text-5xl">GGStream</h3>
                  </div>
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-coral shadow-lg shadow-red-500/25 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <Play className="ml-1 h-6 w-6 fill-white" />
                  </span>
                </div>

                <div className="relative mt-10 flex h-28 items-end gap-1.5 rounded-3xl border border-white/10 bg-white/[0.06] px-5 pb-5 pt-8 backdrop-blur">
                  {bars.map((height, index) => (
                    <span
                      key={index}
                      className="wave-bar flex-1 rounded-t-full bg-gradient-to-t from-brand to-cyan-300"
                      style={{ height: `${height}%`, animationDelay: `${index * 0.08}s` }}
                    />
                  ))}
                  <span className="absolute right-5 top-4 rounded-full bg-white/10 px-3 py-1 text-[11px] font-black uppercase tracking-wide text-blue-100">
                    1080p30 test
                  </span>
                </div>

                <div className="relative mt-5 grid min-w-0 grid-cols-2 gap-3">
                  <div className="min-w-0 rounded-2xl bg-white/[0.07] p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-blue-200">GGStream</p>
                    <p className="font-display mt-1 break-words text-xl font-bold sm:text-2xl">48.3% · 33.8 MB</p>
                  </div>
                  <div className="min-w-0 rounded-2xl bg-white/[0.07] p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-blue-200">ADV Screen Recorder (recording)</p>
                    <p className="font-display mt-1 break-words text-xl font-bold sm:text-2xl">57.8% · 72.3 MB</p>
                  </div>
                </div>

                <div className="relative mt-3 grid min-w-0 grid-cols-2 gap-3 text-sm">
                  <div className="min-w-0 rounded-2xl bg-white/[0.07] p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-blue-200">Livestream 1080p30</p>
                    <p className="mt-1 font-black">39.5% CPU · 33.9 MB PSS</p>
                  </div>
                  <div className="min-w-0 rounded-2xl bg-white/[0.07] p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-blue-200">Recording native H.265</p>
                    <p className="mt-1 font-black">43.5% CPU · 39.4 MB PSS</p>
                  </div>
                </div>
                <p className="relative mt-3 text-xs leading-5 text-blue-100/80">
                  Measured on a OnePlus 11R with release builds using adb top and dumpsys
                  meminfo. PSS is the fair RAM number. The codec-matched recording test against
                  ADV Screen Recorder used native resolution at 15 Mbps H.264 on both apps,
                  where GGStream used about 16% less CPU and 53% less RAM. In five
                  natural-usage livestream runs on 17 December, CPU averaged about 37%
                  (33.0 to 40.1%) and RAM about 41 MB PSS (38.8 to 44.7 MB).
                </p>

                <div className="relative mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    ["/projects/ggstream-ready.webp", "GGStream ready to go live screen"],
                    ["/projects/ggstream-live.webp", "GGStream live streaming screen"],
                    ["/projects/ggstream-recording.webp", "GGStream recording screen"],
                    ["/projects/ggstream-settings.webp", "GGStream settings and chat overlay screen"],
                  ].map(([src, alt], index) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => openPrototype("ggstream", index === 0 ? "gg-ready" : index === 1 ? "gg-live" : index === 2 ? "gg-recording" : "gg-settings")}
                      className={`overflow-hidden rounded-2xl border border-white/15 bg-black shadow-xl transition duration-500 hover:z-10 hover:rotate-0 hover:scale-105 ${index === 0 ? "-rotate-2" : index === 3 ? "rotate-2" : ""}`}
                      aria-label={`Open ${alt} in the interactive phone`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={alt} className="h-44 w-full object-cover object-top sm:h-52" loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-lg leading-8 text-muted">
                  Streams games to YouTube and records gameplay locally from Android. Kotlin
                  handles capture and hardware encoding. A Rust core handles FLV muxing, the RTMP
                  session and fragmented MP4 recording.
                </p>
                <div className="mt-6">
                  <TagList tags={["Kotlin", "Rust", "Jetpack Compose", "MediaCodec", "RTMP"]} />
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openPrototype("ggstream", "gg-ready")}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-panel px-5 font-black text-white transition hover:-translate-y-0.5 hover:bg-brand active:scale-95"
                  >
                    <Smartphone className="h-5 w-5" /> Open in 3D phone
                  </button>
                  <a
                    href="https://github.com/NepThunder/GGStream"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 font-black text-brand transition hover:gap-3 hover:text-brand-dark"
                  >
                    View GGStream <ArrowUpRight className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </ProjectCard>
          </Reveal>

          <Reveal delay={0.12}>
            <ProjectCard className="h-full">
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-brand to-violet p-6 text-white sm:p-8">
                <div className="absolute -right-16 top-10 h-56 w-56 rounded-full border-[28px] border-white/10" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-blue-100">
                      <CalendarClock className="h-4 w-4" />
                      Daily production use
                    </p>
                    <h3 className="font-display mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                      Post Scheduler
                    </h3>
                  </div>
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sun text-ink shadow-lg shadow-amber-500/25 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Rocket className="h-6 w-6" />
                  </span>
                </div>

                <div className="relative mt-10 space-y-3">
                  {[
                    ["09:02", "Morning post", "Published"],
                    ["09:07", "Reel with thumbnail", "Published"],
                    ["09:12", "Story", "Queued"],
                  ].map(([time, title, status], index) => (
                    <motion.div
                      key={title}
                      initial={{ opacity: 0, x: 28 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.18 + index * 0.14, duration: 0.55 }}
                      className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 rounded-2xl border border-white/15 bg-white/12 p-4 backdrop-blur sm:flex sm:gap-4"
                    >
                      <span className="font-display shrink-0 rounded-xl bg-white px-3 py-2 text-sm font-bold text-ink">
                        {time}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-black leading-snug">{title}</span>
                        <span className="block text-sm text-blue-100">Facebook Page queue</span>
                      </span>
                      <span
                        className={`col-span-2 ml-auto inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-black sm:col-span-1 ${
                          status === "Published" ? "bg-mint text-white" : "bg-sun text-ink"
                        }`}
                      >
                        {status === "Published" ? <Check className="h-3.5 w-3.5" /> : null}
                        {status}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <div className="relative mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    ["/projects/post-scheduler-create.webp", "Post Scheduler create screen with placeholder Page"],
                    ["/projects/post-scheduler-publish.webp", "Post Scheduler publish queue screen"],
                    ["/projects/post-scheduler-connect.webp", "Post Scheduler connected Pages screen with placeholder Pages"],
                  ].map(([src, alt], index) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => openPrototype("post-scheduler", index === 0 ? "post-create" : index === 1 ? "post-publish" : "post-connect")}
                      className={`overflow-hidden rounded-2xl border border-white/20 bg-black shadow-xl transition duration-500 hover:z-10 hover:rotate-0 hover:scale-105 ${index === 0 ? "-rotate-2" : index === 3 ? "rotate-2" : ""}`}
                      aria-label={`Open ${alt} in the interactive phone`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={alt} className="h-44 w-full object-cover object-top sm:h-52" loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-lg leading-8 text-muted">
                  Schedules posts, reels and stories for Facebook Pages. A durable queue and
                  one-minute publisher loop work around Facebook&apos;s ten-minute minimum.
                </p>
                <div className="mt-6">
                  <TagList tags={["Kotlin", "Node.js", "Express", "Graph API", "Oracle Cloud"]} />
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openPrototype("post-scheduler", "post-create")}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-panel px-5 font-black text-white transition hover:-translate-y-0.5 hover:bg-brand active:scale-95"
                  >
                    <Smartphone className="h-5 w-5" /> Open in 3D phone
                  </button>
                  <a
                    href="https://github.com/NepThunder/post-scheduler"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 font-black text-brand transition hover:gap-3 hover:text-brand-dark"
                  >
                    View Post Scheduler <ArrowUpRight className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </ProjectCard>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal>
            <ProjectCard className="h-full p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-violet/12 text-violet">
                  <BrainCircuit className="h-7 w-7" />
                </span>
                <span className="rotate-3 rounded-full bg-sun px-3 py-1 text-xs font-black uppercase tracking-wide text-ink">
                  AI tool
                </span>
              </div>
              <h3 className="font-display mt-7 text-3xl font-bold tracking-tight text-ink">SimplifyAI</h3>
              <p className="mt-3 leading-7 text-muted">
                Answers questions about PDF documents with LangChain and the OpenAI API, backed by
                Prisma and PostgreSQL.
              </p>
              <div className="mt-6">
                <TagList tags={["Next.js", "LangChain", "OpenAI API", "PostgreSQL"]} />
              </div>
              <a
                href="https://github.com/NepThunder/chatwithpdfdocument"
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 font-black text-brand transition hover:gap-3"
              >
                View project <ArrowUpRight className="h-5 w-5" />
              </a>
            </ProjectCard>
          </Reveal>

          <Reveal delay={0.1}>
            <ProjectCard className="h-full p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-mint/12 text-emerald-700">
                  <Bot className="h-7 w-7" />
                </span>
                <span className="-rotate-3 rounded-full bg-blue-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-brand-dark">
                  Python
                </span>
              </div>
              <h3 className="font-display mt-7 text-3xl font-bold tracking-tight text-ink">RockyBot</h3>
              <p className="mt-3 leading-7 text-muted">
                A news research tool built with Python, LangChain, OpenAI embeddings and FAISS.
              </p>
              <div className="mt-6">
                <TagList tags={["Python", "LangChain", "Embeddings", "FAISS"]} />
              </div>
              <a
                href="https://github.com/NepThunder/Rockybot"
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 font-black text-brand transition hover:gap-3"
              >
                View project <ArrowUpRight className="h-5 w-5" />
              </a>
            </ProjectCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Experience() {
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

function Skills() {
  const groups = [
    {
      icon: Smartphone,
      title: "Mobile",
      copy: "Native and cross-platform apps that feel at home on the device.",
      tags: ["Kotlin", "Flutter", "Dart", "Jetpack Compose", "MediaCodec"],
      color: "bg-blue-50 text-brand",
    },
    {
      icon: Cpu,
      title: "Systems",
      copy: "Performance work close to the metal, with measurements to back it up.",
      tags: ["Rust", "RTMP", "FLV", "Fragmented MP4", "UniFFI"],
      color: "bg-orange-50 text-orange-600",
    },
    {
      icon: Server,
      title: "Backend",
      copy: "APIs, queues and storage for products people use every day.",
      tags: ["Node.js", "Express", "PostgreSQL", "Firebase", "Oracle Cloud"],
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      icon: BrainCircuit,
      title: "AI tools",
      copy: "Practical document and research tools built around language models.",
      tags: ["Python", "LangChain", "OpenAI API", "FAISS", "Next.js"],
      color: "bg-violet-50 text-violet",
    },
  ];

  return (
    <section id="skills" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="A small stack, used deeply."
          copy="The tools change by project. The habit stays the same: build it, run it on real hardware, then improve what the data shows."
        />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {groups.map((group, index) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} delay={index * 0.08}>
                <motion.article
                  whileHover={{ y: -8, rotate: index % 2 === 0 ? -0.6 : 0.6 }}
                  className="h-full rounded-[2rem] border border-line bg-cream p-6 shadow-sm"
                >
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl ${group.color}`}>
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="font-display mt-7 text-2xl font-bold text-ink">{group.title}</h3>
                  <p className="mt-3 min-h-20 leading-7 text-muted">{group.copy}</p>
                  <div className="mt-6">
                    <TagList tags={group.tags} />
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-6 grid gap-4 rounded-[2rem] border border-line bg-panel p-6 text-white sm:p-8 lg:grid-cols-4">
            {[
              [Code2, "Build", "Start with the smallest useful version."],
              [Gauge, "Measure", "Check CPU, memory and behaviour on device."],
              [Wrench, "Fix", "Follow the logs, not the first guess."],
              [Rocket, "Ship", "Release, watch it in use, then refine."],
            ].map(([Icon, title, copy]) => {
              const StepIcon = Icon as typeof Code2;
              return (
                <div key={title as string} className="rounded-3xl bg-white/[0.06] p-5">
                  <StepIcon className="h-7 w-7 text-sun" />
                  <h3 className="font-display mt-5 text-xl font-bold">{title as string}</h3>
                  <p className="mt-2 leading-6 text-slate-300">{copy as string}</p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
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
                I have been programming for about nine years across personal, academic,
                open-source and paid work. The projects I keep returning to are the ones I use
                myself, because daily use finds the rough edges fast.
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

function Contact() {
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

function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    try {
      if (!localStorage.getItem("portfolio-consent")) setVisible(true);
    } catch {}
  }, []);
  const choose = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem("portfolio-consent", value);
    } catch {}
    window.dispatchEvent(new CustomEvent("portfolio-consent", { detail: value }));
    setVisible(false);
  };
  if (!visible) return null;
  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-xl rounded-3xl border border-line bg-cream/95 p-5 shadow-2xl backdrop-blur sm:inset-x-auto sm:right-5 sm:mx-0"
    >
      <p className="font-display text-lg font-bold text-ink">Cookies and privacy</p>
      <p className="mt-1 text-sm leading-6 text-muted">
        This site stores only your theme and consent choices. With your permission, the
        interactive phone also looks up your approximate city and weather. No tracking, no ads.{" "}
        <a href="/privacy/" className="font-black text-brand hover:underline">
          Privacy Policy
        </a>
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="rounded-full bg-brand px-5 py-2.5 text-sm font-black text-white"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose("declined")}
          className="rounded-full border border-line px-5 py-2.5 text-sm font-black text-ink"
        >
          Decline
        </button>
      </div>
    </div>
  );
}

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
