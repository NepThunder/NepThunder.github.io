"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { bootOverlayTransform } from "./bootProjection";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

export function HeroWithBoot() {
  const [sceneReady, setSceneReady] = useState(false);
  const [minBootDone, setMinBootDone] = useState(false);
  const [slowLoad, setSlowLoad] = useState(false);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [active, setActive] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const handleReady = useCallback(() => setSceneReady(true), []);

  useEffect(() => {
    const minTimer = window.setTimeout(() => setMinBootDone(true), 1150);
    const slowTimer = window.setTimeout(() => setSlowLoad(true), 8000);
    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(slowTimer);
    };
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => setSize({ width: el.clientWidth, height: el.clientHeight });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    const visibility = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting && document.visibilityState === "visible"),
      { rootMargin: "120px" },
    );
    visibility.observe(el);
    const onVisibilityChange = () => {
      const rect = el.getBoundingClientRect();
      setActive(document.visibilityState === "visible" && rect.bottom > -120 && rect.top < window.innerHeight + 120);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const booting = !(sceneReady && minBootDone);
  const elH = size.height * 0.811;
  const elW = elH * (2.18 / 4.55);
  const bob = size.height * 0.0141;

  return (
    <div ref={wrapRef} className="relative h-full w-full">
      <HeroScene onReady={handleReady} active={active} />
      <AnimatePresence>
        {booting && size.width > 0 ? (
          <motion.div
            key="hero-boot"
            className="pointer-events-none absolute inset-0 z-10"
            role="status"
            aria-label="Phone booting, loading 3D scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, -bob, 0, bob, 0] }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.45, ease: "easeOut" },
              y: { duration: 5.46, repeat: Infinity, ease: "easeInOut", times: [0, 0.25, 0.5, 0.75, 1] },
            }}
          >
            <div
              className="absolute rounded-[2rem] border border-zinc-400/60 bg-[linear-gradient(145deg,#e8eef1,#b9c8cf_55%,#93a8b1)] shadow-[0_35px_80px_rgba(15,23,42,0.35)]"
              style={{
                width: elW,
                height: elH,
                left: `calc(50% - ${elW / 2}px)`,
                top: `calc(50% - ${elH / 2}px)`,
                transform: bootOverlayTransform(size.width, size.height, elW, elH),
                transformOrigin: "0 0",
              }}
            >
              <div
                className="absolute overflow-hidden bg-[radial-gradient(circle_at_50%_38%,rgba(37,99,235,0.35),transparent_58%),linear-gradient(180deg,#05070d,#0a0f1e)]"
                style={{
                  inset: `${elH * 0.0187}px ${elW * 0.0367}px`,
                  borderRadius: elW * 0.085,
                }}
              >
                <div className="absolute left-1/2 top-3 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-zinc-800 ring-1 ring-white/15" />
                <div className="flex h-full flex-col items-center justify-center px-5 text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.82 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    className="grid h-16 w-16 place-items-center rounded-full border border-white/25 bg-white/5 shadow-[0_0_35px_rgba(59,130,246,0.45)] sm:h-20 sm:w-20"
                  >
                    <span className="font-display text-xl font-bold tracking-wide text-white sm:text-2xl">TN</span>
                  </motion.div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.25, duration: 0.5 }}
                    className="font-display mt-4 text-sm font-semibold tracking-[0.22em] text-white"
                  >
                    NEPTHUNDER
                  </motion.p>
                  <div className="mt-7 flex items-center gap-1.5" aria-hidden="true">
                    {[0, 1, 2, 3].map((dot) => (
                      <motion.span
                        key={dot}
                        className="h-1.5 w-1.5 rounded-full bg-blue-400"
                        animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.25, 0.8] }}
                        transition={{ duration: 1.1, repeat: Infinity, delay: dot * 0.16, ease: "easeInOut" }}
                      />
                    ))}
                  </div>
                  <div className="mt-5 h-1 w-24 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
                    <motion.div
                      className="h-full w-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-300"
                      animate={{ x: [-42, 98] }}
                      transition={{ duration: 1.25, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                  <p className="mt-4 text-[11px] font-medium tracking-wide text-zinc-400">
                    {slowLoad && !sceneReady ? "Still booting, slow connection" : "Booting"}
                  </p>
                </div>
                <p className="absolute inset-x-0 bottom-5 text-center text-[10px] font-medium tracking-[0.18em] text-zinc-500">
                  POWERED BY ANDROID
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
