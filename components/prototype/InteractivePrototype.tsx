"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { CalendarDays, Radio, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { CameraApp, ChromeApp, ContactsApp, MessagesApp, PhoneApp } from "../AndroidApps";
import { screenshots } from "./data";
import { GGStreamApp } from "./GGStreamApp";
import { HomeScreen } from "./HomeScreen";
import { useGGStreamState } from "./hooks/useGGStreamState";
import { usePhoneShellState } from "./hooks/usePhoneShellState";
import { usePostSchedulerState } from "./hooks/usePostSchedulerState";
import { NotificationShade, PhoneGestures } from "./NotificationShade";
import { PostSchedulerApp } from "./PostSchedulerApp";
import type { PrototypeApp, PrototypeScreen } from "./types";

export function InteractivePrototype({
  app,
  onAppChange,
  requestedScreen,
  onScreenSelect,
  onOpenApp,
}: {
  app: PrototypeApp;
  onAppChange: (app: PrototypeApp) => void;
  requestedScreen: { screen: PrototypeScreen; nonce: number } | null;
  onScreenSelect: (screen: PrototypeScreen) => void;
  onOpenApp: (app: PrototypeApp) => void;
}) {
  const shell = usePhoneShellState({ onAppChange });
  const gg = useGGStreamState({ showToast: shell.showToast });
  const post = usePostSchedulerState({ showToast: shell.showToast });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3.5, 3.5]), { stiffness: 140, damping: 18 });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2.5, -2.5]), { stiffness: 140, damping: 18 });

  useEffect(() => {
    if (!requestedScreen) return;
    const frame = requestAnimationFrame(() => {
      const { screen } = requestedScreen;
      shell.setOpenApp(screen.startsWith("gg-") ? "ggstream" : "post-scheduler");
      shell.setShade(false);
      if (screen === "gg-ready") {
        gg.setGgMode("Live stream");
        gg.setGgLive(false);
        gg.setGgSettings(false);
      }
      if (screen === "gg-live") {
        gg.setGgMode("Live stream");
        gg.setGgLive(true);
        gg.setGgSettings(false);
        gg.setLiveSeconds((value) => Math.max(value, 8));
      }
      if (screen === "gg-recording") {
        gg.setGgMode("Recording");
        gg.setGgLive(false);
        gg.setGgSettings(false);
      }
      if (screen === "gg-settings") {
        gg.setGgSettings(true);
      }
      if (screen === "post-create") post.setPostTab("Create");
      if (screen === "post-publish") post.setPostTab("Publish");
      if (screen === "post-connect") post.setPostTab("Connect");
      if (screen === "post-insights") post.setPostTab("Insights");
    });
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedScreen]);

  const handleBack = () => {
    if (post.datePicker) { post.setDatePicker(null); return; }
    if (post.menuId !== null) { post.setMenuId(null); return; }
    if (shell.shadeOpen) { shell.setShade(false); return; }
    if (shell.openApp === "post-scheduler") {
      if (post.editingId !== null) { post.cancelEdit(); return; }
      if (post.goBackTab()) return;
      shell.setOpenApp(null);
      return;
    }
    if (shell.openApp === "ggstream") {
      if (gg.ggSettings) { gg.setGgSettings(false); return; }
      shell.setOpenApp(null);
      return;
    }
    if (shell.openApp) {
      if (!shell.androidBackUsed.current) {
        shell.androidBackUsed.current = true;
        shell.setAndroidReset((value) => value + 1);
        return;
      }
      shell.setOpenApp(null);
    }
  };

  return (
    <div className="relative mb-6 scroll-mt-28 overflow-hidden rounded-[2rem] bg-panel p-5 text-white shadow-[0_24px_70px_rgba(17,24,39,0.22)] sm:p-8 lg:p-10">
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand/35 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-amber-500/25 blur-3xl" aria-hidden="true" />
      <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_400px]">
        <div>
          <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-blue-200">
            <Sparkles className="h-4 w-4" /> Interactive prototype
          </p>
          <h3 className="font-display mt-4 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            A real Android phone, with both apps inside.
          </h3>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-blue-100/80">
            Hold and pull down the notification bar, then open GGStream, Post Scheduler,
            Phone, Camera, Messages, Contacts or Browser. The camera uses your webcam with browser
            permission, and captures stay temporary until refresh. Nothing is streamed or published.
          </p>
          <p className="mt-4 max-w-2xl rounded-2xl border border-amber-300/30 bg-amber-400/10 px-4 py-3 text-sm font-bold leading-6 text-amber-100 lg:hidden">
            Best experienced on desktop. The interactive phone works here, but a larger screen
            shows the full functionality of the site.
          </p>

          <div className="mt-8 grid max-w-xl grid-cols-2 gap-3" role="tablist" aria-label="Choose app prototype">
            {([
              { id: "ggstream", name: "GGStream", detail: "Stream and record", icon: Radio, color: "bg-amber-500 text-black", iconSrc: "/projects/ggstream-icon.webp" },
              { id: "post-scheduler", name: "Post Scheduler", detail: "Queue and publish", icon: CalendarDays, color: "bg-blue-500 text-white", iconSrc: "/projects/post-scheduler-icon.webp" },
            ] as const).map((item) => {
              const Icon = item.icon;
              const active = app === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onOpenApp(item.id)}
                  className={`rounded-3xl border p-4 text-left text-white transition active:scale-[0.98] ${
                    active
                      ? item.id === "ggstream"
                        ? "border-amber-400/70 bg-amber-500/15 shadow-[0_0_0_1px_rgba(251,191,36,0.45),0_18px_40px_rgba(245,158,11,0.18)]"
                        : "border-blue-400/70 bg-blue-500/15 shadow-[0_0_0_1px_rgba(96,165,250,0.45),0_18px_40px_rgba(59,130,246,0.18)]"
                      : "border-white/15 bg-white/[0.06] hover:bg-white/10"
                  }`}
                >
                  <span className={`grid h-11 w-11 place-items-center overflow-hidden rounded-2xl ${item.color}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.iconSrc} alt="" className="h-full w-full object-cover" />
                    <Icon className="sr-only" />
                  </span>
                  <span className="mt-3 block font-black">{item.name}</span>
                  <span className={`mt-1 block text-sm ${active ? "text-blue-50/85" : "text-blue-100/70"}`}>{item.detail}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-200">Actual screens</p>
            <div className="mt-3 grid max-w-xl grid-cols-4 gap-3">
              {screenshots[app].map((shot) => (
                <button
                  key={shot.screen}
                  type="button"
                  onClick={() => {
                    onScreenSelect(shot.screen);
                  }}
                  className="group overflow-hidden rounded-2xl border border-white/15 bg-white/5 text-left transition hover:-translate-y-1 hover:border-white/40"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={shot.src} alt={`${shot.label} screen`} className="h-32 w-full object-cover object-top transition duration-500 group-hover:scale-105 sm:h-40" loading="lazy" />
                  <span className="block px-2 py-2 text-center text-[11px] font-black">{shot.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className="relative mx-auto w-full max-w-[360px] [perspective:1200px]"
          onMouseMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
            mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
          }}
          onMouseLeave={() => {
            mouseX.set(0);
            mouseY.set(0);
          }}
        >
          <div className="pointer-events-none absolute -left-24 top-28 z-20 hidden rotate-[-8deg] lg:block rounded-2xl bg-sun px-3 py-2 text-xs font-black text-ink shadow-xl">Tap me</div>
          <div className="pointer-events-none absolute -left-36 bottom-44 z-20 hidden rotate-[7deg] lg:block rounded-2xl bg-mint px-3 py-2 text-xs font-black text-white shadow-xl">No real action</div>
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative rounded-[2.25rem] border border-white/25 bg-zinc-950 p-2 shadow-[35px_45px_80px_rgba(0,0,0,0.45)]"
          >
            <div className="absolute -right-[3px] top-28 h-20 w-[3px] rounded-r bg-zinc-700" aria-hidden="true" />
            <div className="absolute -right-[3px] top-52 h-12 w-[3px] rounded-r bg-zinc-700" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-0 z-50 rounded-[2.25rem] bg-gradient-to-br from-white/18 via-transparent to-transparent" aria-hidden="true" />
            <div className="relative h-[620px] overflow-hidden rounded-[1.9rem] bg-zinc-950 sm:h-[690px]">
              <div className="absolute left-1/2 top-2.5 z-40 h-4 w-4 -translate-x-1/2 rounded-full bg-black ring-2 ring-zinc-800" aria-hidden="true"><span className="absolute left-1 top-1 h-1.5 w-1.5 rounded-full bg-blue-900" /></div>

              <AnimatePresence mode="wait" initial={false}>
                {shell.openApp === null ? (
                  <HomeScreen shell={shell} ggLive={gg.ggLive} queue={post.queue} />
                ) : shell.openApp === "ggstream" ? (

                  <GGStreamApp gg={gg} showToast={shell.showToast} />
                ) : shell.openApp === "post-scheduler" ? (
                  <PostSchedulerApp post={post} showToast={shell.showToast} />
                ) : shell.openApp === "phone" ? (
                  <PhoneApp key={`phone-${shell.callTarget?.name ?? "dialer"}-${shell.androidReset}`} showToast={shell.showToast} initialCall={shell.callTarget} />
                ) : shell.openApp === "camera" ? (
                  <CameraApp key="camera" showToast={shell.showToast} gallery={shell.gallery} setGallery={shell.setGallery} grant={shell.cameraGrant} setGrant={shell.setCameraGrant} sessionStream={shell.cameraStream} setSessionStream={shell.setCameraStream} onClose={() => shell.setOpenApp(null)} />
                ) : shell.openApp === "messages" ? (
                  <MessagesApp key={`messages-${shell.messageTarget ?? "list"}-${shell.androidReset}`} initialContact={shell.messageTarget} onCall={shell.startDummyCall} showToast={shell.showToast} />
                ) : shell.openApp === "contacts" ? (
                  <ContactsApp
                    key="contacts"
                    showToast={shell.showToast}
                    onCall={shell.startDummyCall}
                    onMessage={(name) => {
                      shell.setMessageTarget(name);
                      shell.openFromHome("messages");
                    }}
                  />
                ) : (
                  <ChromeApp key={`chrome-${shell.androidReset}`} showToast={shell.showToast} />
                )}
              </AnimatePresence>
              <NotificationShade shell={shell} gg={gg} post={post} />

              <PhoneGestures shell={shell} handleBack={handleBack} />

              <AnimatePresence>
                {shell.toast ? (
                  <motion.p initial={{ opacity: 0, y: 18, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.96 }} className="pointer-events-none absolute bottom-28 left-1/2 z-[60] w-max max-w-[88%] -translate-x-1/2 rounded-full bg-white px-4 py-2.5 text-center text-xs font-black text-black shadow-2xl">
                    {shell.toast}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
