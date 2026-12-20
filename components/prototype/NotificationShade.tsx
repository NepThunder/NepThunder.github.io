"use client";

import { AnimatePresence, motion } from "motion/react";
import { BatteryFull, Bell, Bluetooth, ChevronDown, ChevronLeft, ChevronRight, Flashlight, Pause, Plane, Signal, Wifi } from "lucide-react";
import { formatClock } from "./shared";
import type { GGStreamState } from "./hooks/useGGStreamState";
import type { PhoneShellState } from "./hooks/usePhoneShellState";
import type { PostSchedulerState } from "./hooks/usePostSchedulerState";

export function NotificationShade({ shell, gg, post }: { shell: PhoneShellState; gg: GGStreamState; post: PostSchedulerState }) {
  const { clock, dateLabel, endShadeDrag, moveShadeDrag, notificationsCleared, openApp, openFromHome, quickSettings, setNotificationsCleared, setQuickSettings, setShade, shadeDragging, shadeOpen, shadeProgress, showToast, startShadeDrag, suppressShadeClick } = shell;
  const { chatVisible, ggLive, ggRecording, ggTheme, recordSeconds, setChatExpanded, setChatVisible, setGgLive, setGgRecording } = gg;
  const { queue, queuePaused } = post;
  return (
    <>
              <div
                role="button"
                tabIndex={0}
                aria-label="Notification bar. Hold and pull down to open notifications"
                onPointerDown={startShadeDrag}
                onPointerMove={moveShadeDrag}
                onPointerUp={endShadeDrag}
                onPointerCancel={endShadeDrag}
                onClick={() => {
                  if (!suppressShadeClick.current) setShade(!shadeOpen);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setShade(!shadeOpen);
                  }
                }}
                className={`absolute inset-x-0 top-0 z-[70] flex h-10 cursor-grab touch-none select-none items-center justify-between px-6 pt-1 transition hover:bg-black/5 active:cursor-grabbing ${
                  shadeProgress > 0.5 || openApp === null || openApp === "phone" || openApp === "camera" || openApp === "post-scheduler" || (openApp === "ggstream" && ggTheme === "Dark")
                    ? "text-white"
                    : "text-zinc-900"
                }`}
              >
                <span className="flex items-center gap-2 text-xs font-black">
                  {clock}
                  {!notificationsCleared ? <Bell className="h-3.5 w-3.5" /> : null}
                  {ggLive ? <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[9px] font-black">LIVE</span> : null}
                </span>
                <span className="flex items-center gap-1.5" aria-hidden="true">
                  <Signal className="h-3.5 w-3.5" />
                  {quickSettings.airplane ? <Plane className="h-3.5 w-3.5" /> : quickSettings.wifi ? <Wifi className="h-3.5 w-3.5" /> : null}
                  <span className="text-[10px] font-black">86%</span>
                  <BatteryFull className="h-4 w-4" />
                </span>
              </div>

              <AnimatePresence>
                {shadeProgress > 0 ? (
                  <motion.div
                    key="shade"
                    initial={false}
                    animate={{ y: `${(shadeProgress - 1) * 102}%` }}
                    exit={{ y: "-102%" }}
                    transition={shadeDragging ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 34 }}
                    className="absolute inset-0 z-[80] overflow-hidden bg-[#09090bf5] text-white backdrop-blur-xl"
                  >
                    <div className="prototype-scroll h-full overflow-y-auto px-5 pb-24 pt-14">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-display text-4xl font-bold">{clock}</p>
                          <p className="mt-1 text-sm font-bold text-white/65">{dateLabel}</p>
                        </div>
                        <button type="button" aria-label="Close notification shade" onClick={() => setShade(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition active:scale-95">
                          <ChevronDown className="h-6 w-6 rotate-180" />
                        </button>
                      </div>

                      <div className="mt-7 grid grid-cols-4 gap-3">
                        {([
                          { key: "wifi", label: "Wi-Fi", icon: Wifi },
                          { key: "bluetooth", label: "Bluetooth", icon: Bluetooth },
                          { key: "flashlight", label: "Torch", icon: Flashlight },
                          { key: "airplane", label: "Airplane", icon: Plane },
                        ] as const).map((item) => {
                          const Icon = item.icon;
                          const active = quickSettings[item.key];
                          return (
                            <button
                              key={item.key}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setQuickSettings((settings) => ({ ...settings, [item.key]: !settings[item.key] }))}
                              className="flex flex-col items-center gap-2 text-[11px] font-black"
                            >
                              <span className={`grid h-14 w-14 place-items-center rounded-full transition active:scale-95 ${active ? "bg-blue-500 text-white" : "bg-white/12 text-white/70"}`}>
                                <Icon className="h-6 w-6" />
                              </span>
                              {item.label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-8 flex items-center justify-between">
                        <h4 className="font-black">Notifications</h4>
                        {!notificationsCleared ? (
                          <button type="button" onClick={() => setNotificationsCleared(true)} className="text-sm font-black text-blue-300">Clear all</button>
                        ) : null}
                      </div>

                      {notificationsCleared ? (
                        <div className="mt-5 rounded-3xl bg-white/8 p-6 text-center text-sm font-bold text-white/60">No notifications</div>
                      ) : (
                        <div className="mt-4 space-y-3">
                          <div className="rounded-3xl bg-white/10 p-4">
                            <button type="button" onClick={() => openFromHome("ggstream")} className="flex w-full gap-3 text-left transition active:scale-[0.98]">
                              <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-2xl bg-[#1a1617]">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src="/projects/ggstream-icon.webp" alt="" className="h-full w-full object-cover" /></span>
                              <span className="min-w-0 flex-1">
                                <span className="flex justify-between gap-3 text-xs font-black text-white/55"><span>GGStream {ggRecording ? formatClock(recordSeconds) : ""}</span><span>Just now</span></span>
                                <span className="mt-1 block font-black">GGStream</span>
                                <span className="mt-0.5 block text-sm text-white/65">{ggLive ? "Live" : ggRecording ? "Recording. Tap Stop to finish." : "Ready when you are"}</span>
                              </span>
                            </button>
                            {ggLive || ggRecording ? (
                              <div className="mt-3 flex gap-2 pl-14">
                                <button type="button" onClick={() => { setGgLive(false); setGgRecording(false); showToast(ggLive ? "Prototype stream stopped" : "Prototype recording saved"); }} className="rounded-full bg-white/15 px-4 py-2 text-sm font-black active:scale-95">Stop</button>
                                {ggLive ? <button type="button" onClick={() => { if (chatVisible) { setChatVisible(false); setChatExpanded(false); } else { setChatVisible(true); setChatExpanded(true); } }} className="rounded-full bg-white/15 px-4 py-2 text-sm font-black active:scale-95">{chatVisible ? "Hide chat" : "Show chat"}</button> : null}
                                {ggRecording ? <button type="button" onClick={() => showToast("Prototype recording paused")} className="rounded-full bg-white/15 px-4 py-2 text-sm font-black active:scale-95">Pause</button> : null}
                              </div>
                            ) : null}
                          </div>
                          <button type="button" onClick={() => openFromHome("post-scheduler")} className="flex w-full gap-3 rounded-3xl bg-white/10 p-4 text-left transition active:scale-[0.98]">
                            <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-2xl bg-[#216ccc]">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src="/projects/post-scheduler-icon.webp" alt="" className="h-full w-full object-cover" /></span>
                            <span className="min-w-0 flex-1">
                              <span className="flex justify-between gap-3 text-xs font-black text-white/55"><span>Post Scheduler</span><span>2m</span></span>
                              <span className="mt-1 block font-black">{queuePaused ? "Queue is paused" : "Queue is up to date"}</span>
                              <span className="mt-0.5 block text-sm text-white/65">{queue.filter((item) => item.status === "Queued").length} posts are waiting in the prototype queue.</span>
                            </span>
                          </button>
                        </div>
                      )}
                      <div
                        role="button"
                        tabIndex={0}
                        aria-label="Hold and pull up to close notifications"
                        onPointerDown={startShadeDrag}
                        onPointerMove={moveShadeDrag}
                        onPointerUp={endShadeDrag}
                        onPointerCancel={endShadeDrag}
                        className="mx-auto mt-8 flex h-10 w-36 cursor-grab touch-none select-none items-center justify-center active:cursor-grabbing"
                      >
                        <span className="h-1.5 w-24 rounded-full bg-white/45" />
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
    </>
  );
}

export function PhoneGestures({ shell, handleBack }: { shell: PhoneShellState; handleBack: () => void }) {
  const { backSwipe, gestureStart, setBackSwipe, setOpenApp, setShade, shadeOpen, shadeProgress } = shell;
  return (
    <>
              <div
                role="button"
                tabIndex={0}
                aria-label="Swipe up to go home"
                onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { if (shadeOpen) setShade(false); else setOpenApp(null); } }}
                onPointerDown={(event) => { gestureStart.current = { x: event.clientX, y: event.clientY }; event.currentTarget.setPointerCapture(event.pointerId); }}
                onPointerMove={(event) => {
                  if (!gestureStart.current) return;
                  const dy = gestureStart.current.y - event.clientY;
                  if (dy > 48) {
                    gestureStart.current = null;
                    if (shadeOpen || shadeProgress > 0) setShade(false);
                    else setOpenApp(null);
                  }
                }}
                onPointerUp={() => { gestureStart.current = null; }}
                onPointerCancel={() => { gestureStart.current = null; }}
                className="absolute bottom-0 left-0 z-[90] flex h-9 w-full cursor-grab touch-none select-none items-end justify-center pb-1.5 active:cursor-grabbing"
              >
                <span className="h-1.5 w-32 rounded-full bg-white/85 shadow" />
              </div>
              <div
                aria-hidden="true"
                onPointerDown={(event) => { gestureStart.current = { x: event.clientX, y: event.clientY }; event.currentTarget.setPointerCapture(event.pointerId); }}
                onPointerMove={(event) => {
                  if (!gestureStart.current) return;
                  const dx = gestureStart.current.x - event.clientX;
                  setBackSwipe(Math.max(0, Math.min(dx, 90)));
                  if (dx > 40) {
                    gestureStart.current = null;
                    setBackSwipe(0);
                    handleBack();
                  }
                }}
                onPointerUp={() => { gestureStart.current = null; setBackSwipe(0); }}
                onPointerCancel={() => { gestureStart.current = null; setBackSwipe(0); }}
                className="absolute bottom-10 right-0 top-16 z-[89] w-7 cursor-grab touch-none select-none active:cursor-grabbing"
              >
                {backSwipe > 8 ? (
                  <span style={{ transform: `translateX(${-Math.min(backSwipe, 44)}px)` }} className="absolute right-0 top-1/2 grid h-11 w-8 -translate-y-1/2 place-items-center rounded-l-full bg-white/90 text-black shadow-xl">
                    <ChevronLeft className="h-5 w-5" />
                  </span>
                ) : null}
              </div>
              <div
                aria-hidden="true"
                onPointerDown={(event) => { gestureStart.current = { x: event.clientX, y: event.clientY }; event.currentTarget.setPointerCapture(event.pointerId); }}
                onPointerMove={(event) => {
                  if (!gestureStart.current) return;
                  const dx = event.clientX - gestureStart.current.x;
                  setBackSwipe(-Math.max(0, Math.min(dx, 90)));
                  if (dx > 40) {
                    gestureStart.current = null;
                    setBackSwipe(0);
                    handleBack();
                  }
                }}
                onPointerUp={() => { gestureStart.current = null; setBackSwipe(0); }}
                onPointerCancel={() => { gestureStart.current = null; setBackSwipe(0); }}
                className="absolute bottom-10 left-0 top-16 z-[89] w-7 cursor-grab touch-none select-none active:cursor-grabbing"
              >
                {backSwipe < -8 ? (
                  <span style={{ transform: `translateX(${Math.min(-backSwipe, 44)}px)` }} className="absolute left-0 top-1/2 grid h-11 w-8 -translate-y-1/2 place-items-center rounded-r-full bg-white/90 text-black shadow-xl">
                    <ChevronRight className="h-5 w-5" />
                  </span>
                ) : null}
              </div>
    </>
  );
}
