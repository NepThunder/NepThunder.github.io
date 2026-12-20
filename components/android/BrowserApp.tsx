"use client";

import { ArrowLeft, ArrowRight, EllipsisVertical, Globe, House, LoaderCircle, Lock, Plus, RotateCw, Search } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { AppShell } from "./shared";

type SiteMeta = { title: string; description: string; image: string | null; logo: string | null; publisher: string; screenshot: string | null };

function normaliseUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (!trimmed.includes(".") || trimmed.includes(" ")) {
    return `https://www.google.com/search?q=${encodeURIComponent(trimmed)}`;
  }
  try {
    return new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`).toString();
  } catch {
    return null;
  }
}

export function ChromeApp({ showToast }: { showToast: (message: string) => void }) {
  const frameLoads = useRef(0);
  const [address, setAddress] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [home, setHome] = useState(true);
  const [meta, setMeta] = useState<SiteMeta | null>(null);
  const [loading, setLoading] = useState(false);
  const [frameKey, setFrameKey] = useState(0);
  const requestRef = useRef(0);
  const currentUrl = historyIndex >= 0 ? history[historyIndex] : null;
  const blocked = useMemo(() => {
    if (!currentUrl) return false;
    try {
      const hostname = new URL(currentUrl).hostname.replace(/^www\./, "");
      return ["google.com", "github.com", "facebook.com", "instagram.com", "x.com", "twitter.com", "linkedin.com", "youtube.com"].some((domain) => hostname === domain || hostname.endsWith(`.${domain}`));
    } catch { return false; }
  }, [currentUrl]);
  const host = useMemo(() => {
    if (!currentUrl) return "";
    try { return new URL(currentUrl).hostname.replace(/^www\./, ""); } catch { return currentUrl; }
  }, [currentUrl]);

  const loadMeta = async (url: string) => {
    const request = ++requestRef.current;
    setLoading(true);
    setMeta(null);
    try {
      const response = await fetch(`https://api.microlink.io?url=${encodeURIComponent(url)}&screenshot=true&viewport.width=390&viewport.height=844`);
      const json = await response.json();
      if (request !== requestRef.current) return;
      const data = json?.data ?? {};
      setMeta({
        title: data.title || new URL(url).hostname,
        description: data.description || "No description was returned for this page.",
        image: data.image?.url || null,
        logo: data.logo?.url || null,
        publisher: data.publisher || new URL(url).hostname,
        screenshot: data.screenshot?.url || null,
      });
    } catch {
      if (request === requestRef.current) {
        setMeta({
          title: new URL(url).hostname,
          description: "The page details could not be fetched. The site may block previews or the network may be unavailable.",
          image: null,
          logo: null,
          publisher: new URL(url).hostname,
          screenshot: null,
        });
      }
    } finally {
      if (request === requestRef.current) setLoading(false);
    }
  };

  const navigate = (value: string) => {
    const url = normaliseUrl(value);
    if (!url) {
      showToast("Enter a valid website or search");
      return;
    }
    setHome(false);
    setAddress(url.replace(/^https?:\/\//, ""));
    setHistory((items) => [...items.slice(0, historyIndex + 1), url]);
    setHistoryIndex((index) => index + 1);
    frameLoads.current = 0;
    setFrameKey((key) => key + 1);
    void loadMeta(url);
  };

  const move = (delta: number) => {
    const next = historyIndex + delta;
    if (next < -1 || next >= history.length) return;
    frameLoads.current = 0;
    if (next === -1) {
      setHistoryIndex(-1);
      setHome(true);
      setAddress("");
      return;
    }
    setHome(false);
    setHistoryIndex(next);
    setAddress(history[next].replace(/^https?:\/\//, ""));
    setFrameKey((key) => key + 1);
    void loadMeta(history[next]);
  };


  return (
    <AppShell>
      <div className="flex h-full flex-col bg-white">
        <header className="bg-[#f1f3f4] px-3 pb-3 pt-11">
          <div className="flex items-center gap-1.5">
            <button type="button" aria-label="Back" disabled={home} onClick={() => move(-1)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full disabled:opacity-30 active:scale-95"><ArrowLeft className="h-5 w-5" /></button>
            <button type="button" aria-label="Forward" disabled={historyIndex >= history.length - 1} onClick={() => move(1)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full disabled:opacity-30 active:scale-95"><ArrowRight className="h-5 w-5" /></button>
            <form
              className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-full bg-white px-3 shadow-sm"
              onSubmit={(event) => { event.preventDefault(); navigate(address); }}
            >
              <Lock className="h-4 w-4 shrink-0 text-zinc-600" />
              <label className="sr-only" htmlFor="chrome-address">Website address</label>
              <input id="chrome-address" value={address} onChange={(event) => setAddress(event.target.value)} inputMode="url" autoCapitalize="none" autoCorrect="off" placeholder="Search or type URL" className="min-w-0 flex-1 bg-transparent text-sm font-bold outline-none placeholder:text-zinc-500" />
              <button type="button" aria-label="Reload page" onClick={() => { if (currentUrl) { setFrameKey((key) => key + 1); void loadMeta(currentUrl); } }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full active:scale-95"><RotateCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /></button>
            </form>
            <button type="button" aria-label="Browser menu" onClick={() => showToast("Browser menu is simulated")} className="grid h-10 w-10 shrink-0 place-items-center rounded-full active:scale-95"><EllipsisVertical className="h-5 w-5" /></button>
          </div>
          {loading ? <div className="mt-3 h-1 overflow-hidden rounded-full bg-blue-100"><div className="h-full w-2/3 animate-pulse rounded-full bg-blue-600" /></div> : null}
        </header>

        {home ? (
          <div className="prototype-scroll flex-1 overflow-y-auto px-6 pb-24 pt-10">
            <p className="text-center font-display text-5xl font-bold tracking-tight" aria-label="Google">
              <span className="text-blue-600">G</span><span className="text-red-500">o</span><span className="text-amber-500">o</span><span className="text-blue-600">g</span><span className="text-green-600">l</span><span className="text-red-500">e</span>
            </p>
            <form
              className="mt-7 flex min-h-14 items-center gap-3 rounded-full bg-[#f1f3f4] px-5 shadow-sm"
              onSubmit={(event) => { event.preventDefault(); navigate(address); }}
            >
              <Search className="h-5 w-5 shrink-0 text-zinc-600" />
              <label className="sr-only" htmlFor="chrome-home-search">Search or type URL</label>
              <input id="chrome-home-search" value={address} onChange={(event) => setAddress(event.target.value)} inputMode="url" autoCapitalize="none" autoCorrect="off" placeholder="Search or type URL" className="min-w-0 flex-1 bg-transparent font-bold outline-none placeholder:text-zinc-500" />
            </form>
            <h5 className="mt-9 font-black">Shortcuts</h5>
            <div className="mt-4 grid grid-cols-4 gap-3 text-center text-[11px] font-bold">
              {[
                ["GitHub", "github.com/NepThunder"],
                ["Example", "example.com"],
                ["Wikipedia", "en.wikipedia.org"],
                ["GGStream", "ggstream.netlify.app"],
              ].map(([label, url]) => (
                <button key={label} type="button" onClick={() => navigate(url)} className="active:scale-95">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#f1f3f4] text-blue-700"><Globe className="h-6 w-6" /></span>
                  <span className="mt-1.5 block truncate">{label}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
        <div className="prototype-scroll flex-1 overflow-y-auto pb-24">
          {blocked ? (meta ? (
            <section className="border-b border-zinc-200 px-5 py-4">
              <div className="flex items-start gap-3">
                {meta.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={meta.logo} alt="" className="h-11 w-11 rounded-2xl bg-zinc-100 object-contain p-1.5" />
                ) : (
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700"><Globe className="h-6 w-6" /></span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-black uppercase tracking-wider text-zinc-500">{meta.publisher}</p>
                  <h4 className="mt-0.5 line-clamp-2 font-black leading-5">{meta.title}</h4>
                  <p className="mt-1 line-clamp-3 text-sm leading-5 text-zinc-600">{meta.description}</p>
                </div>
              </div>
              {meta.image && !meta.screenshot ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={meta.image} alt="" className="mt-4 h-36 w-full rounded-3xl object-cover" loading="lazy" />
              ) : null}
              <p className="mt-3 text-xs leading-5 text-zinc-500">{host} does not allow embedding inside another page, so here is {meta.screenshot ? "a live screenshot" : "its overview"} instead.</p>
              {meta.screenshot ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={meta.screenshot} alt={`Screenshot of ${host}`} className="mt-3 w-full rounded-3xl border border-zinc-200" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} />
              ) : null}
            </section>
          ) : (
            <div className="flex items-center gap-3 px-5 py-6 text-sm font-bold text-zinc-600"><LoaderCircle className="h-5 w-5 animate-spin" /> Fetching website details…</div>
          )) : null}

          {!blocked && currentUrl ? (
            <iframe
              key={`${currentUrl}-${frameKey}`}
              title={`Website preview for ${host}`}
              src={currentUrl}
              sandbox="allow-scripts allow-forms allow-popups"
              onLoad={() => {
                frameLoads.current += 1;
                if (frameLoads.current > 1 && currentUrl) {
                  setHistory((items) => [...items.slice(0, historyIndex + 1), currentUrl]);
                  setHistoryIndex((index) => index + 1);
                }
              }}
              referrerPolicy="no-referrer"
              className="h-[520px] w-full bg-white"
            />
          ) : null}
        </div>
        )}

        <nav className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-around bg-[#f1f3f4] px-4 pb-8 pt-2" aria-label="Browser navigation">
          <button type="button" aria-label="Browser home" onClick={() => { setHome(true); setAddress(""); }} className="grid h-11 w-11 place-items-center rounded-full active:scale-95"><House className="h-6 w-6" /></button>
          <span className="grid h-9 min-w-9 place-items-center rounded-lg border-2 border-zinc-700 px-1 text-xs font-black">1</span>
          <button type="button" aria-label="New tab" onClick={() => { setHome(true); setAddress(""); }} className="grid h-11 w-11 place-items-center rounded-full active:scale-95"><Plus className="h-6 w-6" /></button>
        </nav>
      </div>
    </AppShell>
  );
}

