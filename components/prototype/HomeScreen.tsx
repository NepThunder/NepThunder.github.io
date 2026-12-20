"use client";

import { motion } from "motion/react";
import { CloudSun, Search } from "lucide-react";
import { androidApps } from "../AndroidApps";
import type { PhoneShellState } from "./hooks/usePhoneShellState";
import type { PhoneAppId, QueueItem } from "./types";

export function HomeScreen({ shell, ggLive, queue }: { shell: PhoneShellState; ggLive: boolean; queue: QueueItem[] }) {
  const { clock, dateLabel, dockOrder, dockRef, endIconDrag, homeGridRef, iconCells, iconDrag, iconStyle, moveIconDrag, openFromHome, place, setCallTarget, startIconDrag, suppressIconClick } = shell;
  return (
                  <motion.div
                    key="home"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.32 }}
                    className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_20%_10%,#f59e0b_0,transparent_34%),radial-gradient(circle_at_85%_22%,#2563eb_0,transparent_38%),linear-gradient(160deg,#111827_0%,#172554_48%,#3b0764_100%)] text-white"
                  >
                    <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:42px_42px]" aria-hidden="true" />
                    <div className="relative flex h-full flex-col px-5 pb-12 pt-12">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-display text-4xl font-bold leading-none tracking-tight sm:text-5xl">{clock}</p>
                          <p className="mt-2 text-sm font-bold text-white/80">{dateLabel}</p>
                        </div>
                        <div className="rounded-3xl bg-white/15 p-3 text-center backdrop-blur">
                          <CloudSun className="mx-auto h-7 w-7 text-amber-300" />
                          <p className="mt-1 text-sm font-black">{place.temperature === null ? "--°" : `${place.temperature}°`}</p>
                          <p className="max-w-20 truncate text-[10px] font-bold text-white/70">{place.city}</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => openFromHome("chrome")}
                        className="mt-5 flex min-h-12 w-full items-center gap-3 rounded-full bg-white px-4 text-left text-sm font-bold text-zinc-600 shadow-xl transition active:scale-[0.98]"
                        >
                        <span className="font-black"><span className="text-blue-600">G</span><span className="text-red-500">o</span><span className="text-amber-500">o</span><span className="text-blue-600">g</span><span className="text-green-600">l</span><span className="text-red-500">e</span></span>
                        <span className="flex-1">Search</span>
                        <Search className="h-5 w-5" />
                      </button>

                      <div ref={homeGridRef} className="relative mt-6 h-[380px] touch-none sm:h-[416px]">
                        {(Object.keys(iconCells) as PhoneAppId[]).filter((id) => !dockOrder.includes(id)).map((id) => {
                          const android = androidApps.find((item) => item.id === id);
                          const label = id === "ggstream" ? "GGStream" : id === "post-scheduler" ? "Post Scheduler" : android?.label ?? String(id);
                          const Icon = android?.icon;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => { if (!suppressIconClick.current) { if (id === "phone") setCallTarget(null); openFromHome(id); } }}
                              onPointerDown={(event) => startIconDrag(id, event)}
                              onPointerMove={moveIconDrag}
                              onPointerUp={endIconDrag}
                              style={iconStyle(id)}
                              className="absolute flex w-1/4 cursor-grab touch-none select-none flex-col items-center gap-2 active:cursor-grabbing"
                              aria-label={`Open ${label} app`}
                            >
                              <span className="relative block h-14 w-14 sm:h-[4.25rem] sm:w-[4.25rem]">
                                {id === "ggstream" || id === "post-scheduler" ? (
                                  <span className={`block h-full w-full overflow-hidden rounded-[1.35rem] shadow-lg shadow-black/35 ${id === "ggstream" ? "bg-[#1a1617]" : "bg-[#216ccc]"}`}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={id === "ggstream" ? "/projects/ggstream-icon.webp" : "/projects/post-scheduler-icon.webp"} alt={`${label} app icon`} draggable={false} className="pointer-events-none h-full w-full object-cover" />
                                  </span>
                                ) : (
                                  <span className={`relative grid h-full w-full place-items-center rounded-full shadow-lg ${android?.className ?? ""}`}>
                                    {Icon ? <Icon className="h-8 w-8" /> : null}
                                    {id === "chrome" ? <span className="absolute h-7 w-7 rounded-full border-[7px] border-red-500 border-b-green-500 border-l-yellow-400 bg-blue-600" aria-hidden="true" /> : null}
                                  </span>
                                )}
                                {id === "ggstream" && ggLive ? <span className="absolute -right-1.5 -top-1.5 z-10 h-5 w-5 rounded-full border-2 border-white bg-red-500" /> : null}
                                {id === "post-scheduler" && queue.filter((item) => item.status === "Queued").length > 0 ? (
                                  <span className="absolute -right-2 -top-2 z-10 grid h-6 min-w-6 place-items-center rounded-full border-2 border-white bg-red-500 px-1 text-[11px] font-black text-white shadow-lg">
                                    {queue.filter((item) => item.status === "Queued").length}
                                  </span>
                                ) : null}
                                {id === "messages" ? <span className="absolute -right-1 -top-1 z-10 grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1 text-[10px] font-black text-white">3</span> : null}
                              </span>
                              <span className="block w-full max-w-[76px] truncate text-center text-xs font-bold leading-tight sm:text-sm drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]">{label}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-auto">
                        <div ref={dockRef} className="grid grid-cols-5 gap-1 rounded-[2rem] bg-black/25 p-2.5 shadow-xl backdrop-blur">
                          {dockOrder.map((id, slotIndex) => {
                            if (!id) return <span key={`empty-${slotIndex}`} className="min-h-[4.5rem]" aria-hidden="true" />;
                            const android = androidApps.find((item) => item.id === id);
                            const label = id === "ggstream" ? "GGStream" : id === "post-scheduler" ? "Post Scheduler" : android?.label ?? String(id);
                            const Icon = android?.icon;
                            const dragging = iconDrag?.id === id;
                            return (
                              <button
                                key={id}
                                type="button"
                                onClick={() => { if (!suppressIconClick.current) { if (id === "phone") setCallTarget(null); openFromHome(id); } }}
                                onPointerDown={(event) => startIconDrag(id, event)}
                                onPointerMove={moveIconDrag}
                                onPointerUp={endIconDrag}
                                style={dragging && iconDrag ? { transform: `translate(${iconDrag.x}px, ${iconDrag.y}px)`, zIndex: 30, position: "relative" } : undefined}
                                className="flex touch-none select-none flex-col items-center gap-1.5 rounded-3xl py-1.5 transition active:scale-95"
                                aria-label={`Open ${label} app`}
                              >
                                <span className="relative block h-12 w-12">
                                  {id === "ggstream" || id === "post-scheduler" ? (
                                    <span className={`block h-full w-full overflow-hidden rounded-2xl shadow-lg ${id === "ggstream" ? "bg-[#1a1617]" : "bg-[#216ccc]"}`}>
                                      {/* eslint-disable-next-line @next/next/no-img-element */}
                                      <img src={id === "ggstream" ? "/projects/ggstream-icon.webp" : "/projects/post-scheduler-icon.webp"} alt={`${label} app icon`} draggable={false} className="pointer-events-none h-full w-full object-cover" />
                                    </span>
                                  ) : (
                                    <span className={`relative grid h-full w-full place-items-center rounded-full shadow-lg ${android?.className ?? ""}`}>
                                      {Icon ? <Icon className="h-6 w-6" /> : null}
                                      {id === "chrome" ? <span className="absolute h-5 w-5 rounded-full border-[5px] border-red-500 border-b-green-500 border-l-yellow-400 bg-blue-600" aria-hidden="true" /> : null}
                                    </span>
                                  )}
                                  {id === "messages" ? <span className="absolute -right-1 -top-1 z-10 grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1 text-[10px] font-black text-white">3</span> : null}
                                  {id === "post-scheduler" && queue.filter((item) => item.status === "Queued").length > 0 ? (
                                    <span className="absolute -right-1.5 -top-1.5 z-10 grid h-5 min-w-5 place-items-center rounded-full border-2 border-white bg-red-500 px-1 text-[10px] font-black text-white">
                                      {queue.filter((item) => item.status === "Queued").length}
                                    </span>
                                  ) : null}
                                </span>
                                <span className="block w-full truncate text-center text-[10px] font-black">{label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
  );
}
