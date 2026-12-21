"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Bot, BrainCircuit, CalendarClock, Check, Play, Rocket, Smartphone } from "lucide-react";
import { useState } from "react";
import { Reveal, SectionHeading, ProjectCard, TagList } from "./shared";
import { LazyPrototype } from "../prototype/LazyPrototype";
import type { PrototypeApp, PrototypeScreen } from "../InteractivePrototype";

export function Work() {
  const bars = [38, 62, 48, 84, 56, 96, 70, 44, 78, 58, 90, 66, 52, 82, 46, 74];
  const [prototypeApp, setPrototypeApp] = useState<PrototypeApp>("ggstream");
  const [requestedScreen, setRequestedScreen] = useState<{
    screen: PrototypeScreen;
    nonce: number;
  } | null>(null);

  const [prototypeForceLoad, setPrototypeForceLoad] = useState(false);
  const openPrototype = (app: PrototypeApp, screen: PrototypeScreen) => {
    setPrototypeForceLoad(true);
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
    <section id="work" className="scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Selected work"
          title="Built, used and measured."
          copy="Two products carry the story. One streams games from Android. The other runs a publishing queue every day."
        />

        <LazyPrototype
          forceLoad={prototypeForceLoad}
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

                <div className="relative mt-5 grid min-w-0 grid-cols-2 gap-3 text-sm">
                  <div className="min-w-0 rounded-2xl bg-white/[0.12] p-4 backdrop-blur">
                    <p className="text-xs font-bold uppercase tracking-wide text-blue-100">Published so far</p>
                    <p className="mt-1 font-black">160+ posts, reels &amp; stories</p>
                  </div>
                  <div className="min-w-0 rounded-2xl bg-white/[0.12] p-4 backdrop-blur">
                    <p className="text-xs font-bold uppercase tracking-wide text-blue-100">Including</p>
                    <p className="mt-1 font-black">81 photos · 20 reels · 49 stories</p>
                  </div>
                </div>
                <p className="relative mt-3 text-xs leading-5 text-blue-100/80">
                  Published across Pages/Profile, in daily use since 20 November 2026.
                </p>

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

