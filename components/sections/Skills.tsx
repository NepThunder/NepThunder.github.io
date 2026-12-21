"use client";

import { motion } from "motion/react";
import { BrainCircuit, Check, Code2, Cpu, Gauge, Rocket, Server, Smartphone, Wrench } from "lucide-react";
import { Reveal, SectionHeading, TagList } from "./shared";
import { skills } from "./data";

export function Skills() {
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
    <section id="skills" className="scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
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

