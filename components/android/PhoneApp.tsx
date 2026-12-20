"use client";

import { Volume2, Pause, Grid3X3, Delete, House, Mic, Phone, Plus, Search, Video } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "./shared";
import type { DummyCall } from "./shared";
import { contacts, suggestedCallers } from "./data";

export function PhoneApp({ showToast, initialCall }: { showToast: (message: string) => void; initialCall: DummyCall | null }) {
  const [tab, setTab] = useState<"Home" | "Keypad">("Keypad");
  const [number, setNumber] = useState("");
  const [call, setCall] = useState<DummyCall | null>(initialCall);
  const [callSeconds, setCallSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);
  const longPress = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!call) return;
    const timer = setInterval(() => setCallSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [call]);

  const startCall = (caller: { name: string; detail: string; initials: string; color: string } = suggestedCallers[0]) => {
    setCallSeconds(0);
    setMuted(false);
    setSpeaker(false);
    setCall(caller);
  };

  const callNumber = () => {
    if (!number) {
      showToast("Enter a number first");
      return;
    }
    const dialled = number.replace(/\D/g, "");
    const match = suggestedCallers.find((item) => {
      const known = item.detail.replace(/\D/g, "");
      return dialled === known || dialled === `977${known}`;
    });
    startCall(match ?? { name: number, detail: "Dummy call", initials: "#", color: "bg-zinc-700" });
  };

  const press = (value: string) => setNumber((current) => `${current}${value}`.slice(0, 18));

  if (call) {
    return (
      <AppShell dark>
        <div className="flex h-full flex-col bg-[radial-gradient(circle_at_50%_18%,#334155_0,transparent_36%),linear-gradient(180deg,#111827,#030712)] px-6 pb-14 pt-16 text-center">
          <span className={`mx-auto grid h-28 w-28 place-items-center rounded-full text-5xl font-black text-white shadow-2xl ${call.color}`}>{call.initials}</span>
          <h4 className="mt-6 text-3xl font-black">{call.name}</h4>
          {!call.detail.startsWith("Dummy") ? <p className="mt-2 text-sm font-bold text-white/60">{call.detail}</p> : null}
          <p className="mt-4 font-mono text-lg text-emerald-300">
            {Math.floor(callSeconds / 60).toString().padStart(2, "0")}:{(callSeconds % 60).toString().padStart(2, "0")}
          </p>
          <p className="mt-1 text-xs font-black uppercase tracking-[0.18em] text-white/45">{call.detail.toLowerCase().includes("video") ? "Dummy video call" : "Dummy call"}</p>

          <div className="mt-auto grid grid-cols-3 gap-4">
            {[
              { label: muted ? "Unmute" : "Mute", icon: Mic, active: muted, action: () => setMuted((value) => !value) },
              { label: "Keypad", icon: Grid3X3, active: false, action: () => showToast("In-call keypad is simulated") },
              { label: "Speaker", icon: Volume2, active: speaker, action: () => setSpeaker((value) => !value) },
              { label: "Video", icon: Video, active: false, action: () => showToast("Video calling is simulated") },
              { label: "Hold", icon: Pause, active: false, action: () => showToast("Call held in this prototype") },
              { label: "Add call", icon: Plus, active: false, action: () => showToast("Conference calling is simulated") },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.label} type="button" aria-pressed={item.active} onClick={item.action} className="flex flex-col items-center gap-2 text-xs font-black active:scale-95">
                  <span className={`grid h-16 w-16 place-items-center rounded-full ${item.active ? "bg-white text-black" : "bg-white/12 text-white"}`}><Icon className="h-7 w-7" /></span>
                  {item.label}
                </button>
              );
            })}
          </div>
          <button type="button" aria-label="End call" onClick={() => { setCall(null); showToast("Dummy call ended"); }} className="mx-auto mt-10 grid h-[72px] w-[72px] place-items-center rounded-full bg-red-500 shadow-2xl shadow-red-500/30 active:scale-95">
            <Phone className="h-9 w-9 rotate-[135deg]" />
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell dark>
      <div className="flex h-full flex-col bg-[#101218] text-white">
        {tab === "Keypad" ? (
          <>
            <section className="px-4 pt-12">
              <div className="flex items-center justify-between px-1">
                <h4 className="text-lg font-bold text-zinc-200">Suggested</h4>
                <span className="text-xs font-bold text-zinc-500">Most called</span>
              </div>
              <div className="prototype-scroll mt-3 flex snap-x gap-2 overflow-x-auto pb-1">
                {suggestedCallers.map((caller) => (
                  <article key={caller.name} className="flex w-[272px] shrink-0 snap-start items-center gap-3 rounded-[1.4rem] bg-[#24262e] p-3">
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full text-xl font-black text-white ${caller.color}`}>{caller.initials}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-bold">{caller.name}</span>
                      <span className="block truncate text-sm text-zinc-400">{caller.detail}</span>
                      <span className="block text-[11px] font-bold text-zinc-500">{caller.calls}</span>
                    </span>
                    <button type="button" aria-label={`Call ${caller.name}`} onClick={() => startCall(caller)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-zinc-200 transition hover:bg-white/10 active:scale-95">
                      <Phone className="h-6 w-6" />
                    </button>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-2 flex-1 rounded-t-[2rem] bg-[#24262e] px-4 pb-3 pt-3">
              <div className="flex min-h-10 items-center justify-end gap-3 px-2">
                <p className="flex min-w-0 flex-1 justify-end overflow-hidden font-display text-3xl font-bold tracking-wide" aria-label={`Dialled number ${number || "empty"}`}><span className="whitespace-nowrap">{number}</span></p>
                {number ? (
                  <button
                    type="button"
                    aria-label="Delete digit"
                    onClick={() => setNumber((value) => value.slice(0, -1))}
                    onPointerDown={() => { longPress.current = setTimeout(() => setNumber(""), 550); }}
                    onPointerUp={() => { if (longPress.current) clearTimeout(longPress.current); }}
                    onPointerLeave={() => { if (longPress.current) clearTimeout(longPress.current); }}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-zinc-400 active:scale-95"
                  >
                    <Delete className="h-7 w-7" />
                  </button>
                ) : null}
              </div>
              <div className="mt-1 grid grid-cols-3 gap-2">
                {[
                  ["1", "∞"], ["2", "ABC"], ["3", "DEF"],
                  ["4", "GHI"], ["5", "JKL"], ["6", "MNO"],
                  ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"],
                  ["*", ""], ["0", "+"], ["#", ""],
                ].map(([digit, letters]) => (
                  <button
                    key={digit}
                    type="button"
                    aria-label={`Dial ${digit}`}
                    onClick={() => press(digit)}
                    onPointerDown={() => {
                      if (digit === "0") longPress.current = setTimeout(() => press("+"), 550);
                    }}
                    onPointerUp={() => { if (longPress.current) clearTimeout(longPress.current); }}
                    onPointerLeave={() => { if (longPress.current) clearTimeout(longPress.current); }}
                    className="flex h-[58px] flex-col items-center justify-center rounded-full bg-[#11131a] transition hover:bg-[#191c25] active:scale-[0.97]"
                  >
                    <span className="text-[28px] font-medium leading-7">{digit}</span>
                    {letters ? <span className="text-[10px] font-bold tracking-[0.18em] text-zinc-400">{letters}</span> : null}
                  </button>
                ))}
              </div>
              <button type="button" onClick={callNumber} className="mx-auto mt-3 flex min-h-14 items-center gap-3 rounded-full bg-[#67c46a] px-9 text-lg font-bold text-[#102414] shadow-xl active:scale-95">
                <Phone className="h-6 w-6 fill-current" /> Call
              </button>
            </section>
          </>
        ) : (
          <section className="prototype-scroll flex-1 overflow-y-auto px-4 pb-6 pt-12">
            <h4 className="px-1 text-2xl font-black">Phone</h4>
            <label className="mt-4 flex min-h-12 items-center gap-3 rounded-full bg-[#24262e] px-4">
              <Search className="h-5 w-5 text-zinc-400" />
              <span className="sr-only">Search contacts</span>
              <input placeholder="Search contacts" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500" />
            </label>
            <p className="px-1 pb-2 pt-6 text-sm font-bold text-zinc-400">Favourites</p>
            <div className="grid grid-cols-4 gap-3">
              {suggestedCallers.slice(0, 4).map((caller) => (
                <button key={caller.name} type="button" onClick={() => startCall(caller)} className="flex flex-col items-center gap-2 text-center active:scale-95">
                  <span className={`grid h-16 w-16 place-items-center rounded-full text-2xl font-black text-white ${caller.color}`}>{caller.initials}</span>
                  <span className="line-clamp-2 text-xs font-bold">{caller.name}</span>
                </button>
              ))}
            </div>
            <p className="px-1 pb-2 pt-7 text-sm font-bold text-zinc-400">Recents</p>
            <div className="overflow-hidden rounded-[1.6rem] bg-[#1b1e27]">
              {suggestedCallers.map((caller, index) => (
                <button key={caller.name} type="button" onClick={() => startCall(caller)} className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition hover:bg-white/5 active:bg-white/10">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full font-black text-white ${caller.color}`}>{caller.initials}</span>
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate font-bold ${index === 2 ? "text-red-300" : ""}`}>{caller.name}</span>
                    <span className="block truncate text-sm text-zinc-500">{index === 2 ? "Missed" : index % 2 ? "Outgoing" : "Incoming"} · {caller.detail}</span>
                  </span>
                  <span className="text-xs text-zinc-500">{index === 0 ? "17:02" : index < 3 ? "Today" : "Yesterday"}</span>
                  <Phone className="h-5 w-5 text-zinc-400" />
                </button>
              ))}
            </div>
          </section>
        )}

        <nav className="grid grid-cols-2 bg-[#101218] px-8 pb-9 pt-2" aria-label="Phone navigation">
          <button type="button" aria-pressed={tab === "Home"} onClick={() => setTab("Home")} className="flex flex-col items-center gap-1 text-xs font-bold active:scale-95">
            <span className={`grid h-9 w-16 place-items-center rounded-full ${tab === "Home" ? "bg-[#4b4f68]" : ""}`}><House className="h-6 w-6" /></span>
            Home
          </button>
          <button type="button" aria-pressed={tab === "Keypad"} onClick={() => setTab("Keypad")} className="flex flex-col items-center gap-1 text-xs font-bold active:scale-95">
            <span className={`grid h-9 w-16 place-items-center rounded-full ${tab === "Keypad" ? "bg-[#4b4f68]" : ""}`}><Grid3X3 className="h-6 w-6" /></span>
            Keypad
          </button>
        </nav>
      </div>
    </AppShell>
  );
}

