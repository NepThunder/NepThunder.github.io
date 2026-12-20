"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { PrototypeApp, PrototypeScreen } from "./types";

const InteractivePrototype = dynamic(
  () => import("./InteractivePrototype").then((mod) => mod.InteractivePrototype),
  {
    ssr: false,
    loading: () => <PrototypePlaceholder />,
  },
);

function PrototypePlaceholder() {
  return (
    <div className="mb-6 grid min-h-[560px] place-items-center rounded-[2rem] bg-panel text-white" aria-label="Loading interactive prototype">
      <div className="h-64 w-32 animate-pulse rounded-[2rem] border-8 border-white/20 bg-white/10" />
    </div>
  );
}

type LazyPrototypeProps = {
  app: PrototypeApp;
  onAppChange: (app: PrototypeApp) => void;
  requestedScreen: { screen: PrototypeScreen; nonce: number } | null;
  onScreenSelect: (screen: PrototypeScreen) => void;
  onOpenApp: (app: PrototypeApp) => void;
  forceLoad: boolean;
};

export function LazyPrototype({ forceLoad, ...props }: LazyPrototypeProps) {
  const [nearViewport, setNearViewport] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (forceLoad) setNearViewport(true);
  }, [forceLoad]);

  useEffect(() => {
    const el = ref.current;
    if (!el || nearViewport) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [nearViewport]);

  return (
    <div ref={ref} id="prototype">
      {nearViewport ? <InteractivePrototype {...props} /> : <PrototypePlaceholder />}
    </div>
  );
}
