"use client";

import { useEffect, useState } from "react";

export function ConsentBanner() {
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

