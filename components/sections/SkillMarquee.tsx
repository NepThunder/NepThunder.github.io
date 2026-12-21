"use client";

import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { useRef } from "react";
import { skills } from "./data";

export function SkillMarquee() {
  const repeated = [...skills, ...skills, ...skills, ...skills];
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 90, damping: 28, mass: 0.35 });
  const x = useMotionValue(0);
  const direction = useRef(-1);

  useAnimationFrame((_, delta) => {


    const velocity = smoothVelocity.get();
    if (velocity > 8) direction.current = -1;
    if (velocity < -8) direction.current = 1;

    const speed = 1.1 + Math.min(Math.abs(velocity) / 180, 4);
    const next = x.get() + direction.current * speed * (delta / 1000);
    x.set((((next % 25) + 25) % 25) - 25);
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

