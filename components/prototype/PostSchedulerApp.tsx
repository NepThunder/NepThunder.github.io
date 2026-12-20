"use client";

import { motion } from "motion/react";
import { ChartColumn, ChevronDown, CalendarDays, Check, CircleUserRound, Clock3, FilePenLine, ImagePlus, MoreVertical, ChevronLeft, ChevronRight, Pencil, Pause, Play, Plus, RotateCcw, Trash2, Video, X } from "lucide-react";
import { Segmented, Label } from "./shared";
import { pages } from "./data";
import type { PostSchedulerState } from "./hooks/usePostSchedulerState";

export function PostSchedulerApp({ post, showToast }: { post: PostSchedulerState; showToast: (message: string) => void }) {
  const { addToQueue, aiLabel, cancelEdit, caption, datePicker, drafts, editingId, filterDays, filterMode, handlePickedFiles, mediaCount, mediaInputRef, menuId, pickedMedia, postTab, postType, publishFilter, queue, queuePaused, saveEdit, schedule, selectedPage, setAiLabel, setCaption, setDatePicker, setDrafts, setFilterDays, setFilterMode, setMediaCount, setMenuId, setPickedMedia, setPostTab, setPostType, setPublishFilter, setQueue, setQueuePaused, setSchedule, setSelectedPage, setThumbnailAttached, setThumbnailUrl, startEdit, thumbnailAttached, thumbnailInputRef, thumbnailUrl } = post;
  return (
                  <motion.div
                    key="post-scheduler"
                    initial={{ opacity: 0, x: 36, rotateY: -8 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    exit={{ opacity: 0, x: -36, rotateY: 8 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 bg-[#121315] text-white"
                  >
                    <div className="prototype-scroll h-full overflow-y-auto pb-32 pt-10">
                      <header className="flex items-center justify-between bg-[#1d1e20] px-5 py-4">
                        <span className="text-xl font-black">Post Scheduler</span>
                        <button type="button" aria-label="Open connected Pages" onClick={() => setPostTab("Connect")} className="grid h-11 w-11 place-items-center rounded-full transition hover:bg-white/10 active:scale-95">
                          <CircleUserRound className="h-7 w-7 text-zinc-300" />
                        </button>
                      </header>

                      <div className="px-5 py-5">
                        {postTab === "Create" ? (
                          <div className="space-y-4">
                            <h4 className="text-3xl font-medium">{editingId !== null ? "Edit post" : "Create"}</h4>
                            <button type="button" onClick={() => setPostTab("Connect")} className="flex w-full items-center gap-3 rounded-3xl bg-[#242527] p-4 text-left transition active:scale-[0.99]">
                              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-black ${pages[selectedPage].color}`}>{pages[selectedPage].initials}</span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-xs text-zinc-400">Posting to</span>
                                <span className="block truncate font-black">{pages[selectedPage].name}</span>
                              </span>
                              <span className="text-sm font-black text-blue-400">Switch</span>
                            </button>
                            <div><Label>Type</Label><Segmented options={["Post", "Reel", "Story"] as const} value={postType} onChange={setPostType} accent="bg-slate-700 text-white" base="bg-[#1d1e20] text-zinc-400" /></div>
                            {postType !== "Story" ? (
                            <div>
                              <textarea value={caption} onChange={(event) => setCaption(event.target.value)} placeholder="Caption" className="min-h-32 w-full resize-none rounded-3xl border border-zinc-700 bg-transparent p-4 text-sm outline-none transition placeholder:text-zinc-500 focus:border-blue-400 disabled:opacity-45" />
                              <p className="mt-1 text-right text-[11px] text-zinc-500">{caption.length} characters</p>
                            </div>
                            ) : null}
                            <input ref={mediaInputRef} type="file" className="hidden" accept={postType === "Reel" ? "video/*" : "image/*,video/*"} multiple={postType === "Post"} onChange={(event) => { handlePickedFiles(event.target.files); event.target.value = ""; }} />
                            <input ref={thumbnailInputRef} type="file" className="hidden" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) { if (thumbnailUrl) URL.revokeObjectURL(thumbnailUrl); setThumbnailUrl(URL.createObjectURL(file)); setThumbnailAttached(true); showToast("Thumbnail attached"); } event.target.value = ""; }} />
                            <div>
                              <Label>Media</Label>
                              {postType === "Reel" ? (
                                <>
                                  <button type="button" onClick={() => mediaInputRef.current?.click()} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-700 px-4 font-black text-blue-400 transition active:scale-95">
                                    <Video className="h-5 w-5" /> {pickedMedia.length > 0 ? "Change video" : "Pick video"}
                                  </button>
                                  {pickedMedia[0] ? <video src={pickedMedia[0].url} controls playsInline className="mt-3 h-44 w-full rounded-3xl bg-black object-contain" /> : null}
                                </>
                              ) : postType === "Story" ? (
                                <>
                                  <button type="button" onClick={() => mediaInputRef.current?.click()} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-700 px-4 font-black text-blue-400 transition active:scale-95">
                                    <ImagePlus className="h-5 w-5" /> {pickedMedia.length > 0 ? "Change photo or video" : "Pick photo or video"}
                                  </button>
                                  {pickedMedia[0] ? (pickedMedia[0].type === "video" ? <video src={pickedMedia[0].url} controls playsInline className="mt-3 h-44 w-full rounded-3xl bg-black object-contain" /> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={pickedMedia[0].url} alt={pickedMedia[0].name} className="mt-3 h-44 w-full rounded-3xl object-cover" />) : null}
                                </>
                              ) : (
                                <>
                                  <button type="button" onClick={() => mediaInputRef.current?.click()} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-700 px-4 font-black text-blue-400 transition active:scale-95">
                                    <ImagePlus className="h-5 w-5" /> Pick photo or video
                                  </button>
                                  {mediaCount > 0 ? (
                                    <>
                                      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                                        {pickedMedia.length > 0 ? pickedMedia.map((item, index) => (
                                          <span key={item.url} className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-black">
                                            {item.type === "video" ? <video src={item.url} muted playsInline className="h-full w-full object-cover" /> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={item.url} alt={item.name} className="h-full w-full object-cover" />}
                                            <button type="button" aria-label={`Remove media ${index + 1}`} onClick={() => { URL.revokeObjectURL(item.url); setPickedMedia((items) => items.filter((_, i) => i !== index)); setMediaCount((count) => Math.max(0, count - 1)); }} className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-black/60 text-white active:scale-95"><X className="h-4 w-4" /></button>
                                          </span>
                                        )) : Array.from({ length: mediaCount }).map((_, index) => (
                                          <span key={index} className={`relative h-28 w-24 shrink-0 rounded-2xl bg-gradient-to-br ${["from-amber-500 to-rose-500", "from-blue-600 to-violet-600", "from-emerald-500 to-teal-600", "from-orange-500 to-amber-600"][index % 4]}`}>
                                            <button type="button" aria-label={`Remove photo ${index + 1}`} onClick={() => setMediaCount((count) => Math.max(0, count - 1))} className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-black/60 text-white active:scale-95"><X className="h-4 w-4" /></button>
                                          </span>
                                        ))}
                                      </div>
                                      <p className="mt-2 text-xs leading-5 text-zinc-400">{mediaCount} {pickedMedia[0]?.type === "video" ? "video" : "photos"} on this post. Tap X to remove one, or pick new ones to replace them.</p>
                                    </>
                                  ) : null}
                                </>
                              )}
                            </div>
                            {postType !== "Story" ? (
                            <div className="flex items-center justify-between gap-4">
                              <div>
                                <p className="font-black">AI-generated label</p>
                                <p className="mt-1 text-xs leading-5 text-zinc-400">Shows Facebook&apos;s AI info label on this {postType.toLowerCase()}</p>
                              </div>
                              <button type="button" role="switch" aria-checked={aiLabel} aria-label="Toggle AI-generated label" onClick={() => setAiLabel((value) => !value)} className={`relative h-8 w-14 shrink-0 rounded-full transition ${aiLabel ? "bg-blue-500" : "bg-zinc-700"}`}>
                                <span className={`absolute top-1 h-6 w-6 rounded-full bg-white transition-all ${aiLabel ? "left-7" : "left-1"}`} />
                              </button>
                            </div>
                            ) : null}
                            {postType === "Reel" ? (
                              <div>
                                <Label>Custom thumbnail</Label>
                                <button type="button" onClick={() => thumbnailInputRef.current?.click()} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-700 px-4 font-black text-blue-400 transition active:scale-95">
                                  <ImagePlus className="h-5 w-5" /> {thumbnailAttached ? "Change thumbnail" : "Pick thumbnail"}
                                </button>
                                {thumbnailUrl ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={thumbnailUrl} alt="Custom thumbnail" className="mt-3 h-28 w-20 rounded-2xl object-cover" /> : null}
                              </div>
                            ) : null}
                            <div>
                              <Label>Schedule</Label>
                              <div className="flex items-center gap-3 rounded-3xl bg-[#242527] p-4">
                                <Clock3 className="h-6 w-6 text-blue-400" />
                                <span className="flex-1"><span className="block text-xs text-zinc-400">Scheduled</span><span className="font-black">{schedule}</span></span>
                                <button type="button" onClick={() => setDatePicker({ mode: "schedule", day: 19 })} className="font-black text-blue-400">Change</button>
                              </div>
                              <div className="mt-3 grid grid-cols-2 gap-3">
                                <button type="button" onClick={() => { setSchedule("18:00, 19 Dec"); showToast("Moved to the next hour"); }} className="min-h-11 rounded-full border border-zinc-700 font-black text-blue-400 active:scale-95">Next hour</button>
                                <button type="button" onClick={() => addToQueue("Draft")} className="min-h-11 rounded-full border border-zinc-700 font-black text-blue-400 active:scale-95">Save as draft</button>
                              </div>
                            </div>
                            {editingId !== null ? (
                              <>
                                <button type="button" onClick={saveEdit} className="min-h-14 w-full rounded-full bg-blue-400 font-black text-blue-950 transition active:scale-[0.98]">Save changes</button>
                                <button type="button" onClick={() => { setQueue((items) => items.filter((item) => item.id !== editingId)); cancelEdit(); showToast("Prototype publish complete"); }} className="min-h-14 w-full rounded-full border border-zinc-700 font-black text-blue-400 transition active:scale-[0.98]">Publish now</button>
                                <button type="button" onClick={cancelEdit} className="min-h-11 w-full font-black text-blue-400 transition active:scale-[0.98]">Cancel edit</button>
                              </>
                            ) : (
                              <>
                                <button type="button" onClick={() => addToQueue("Queued")} className="min-h-14 w-full rounded-full bg-blue-400 font-black text-blue-950 transition active:scale-[0.98]">Add to Queue</button>
                                <button type="button" onClick={() => addToQueue("Published")} className="min-h-14 w-full rounded-full border border-zinc-700 font-black text-blue-400 transition active:scale-[0.98]">Publish now</button>
                              </>
                            )}
                          </div>
                        ) : null}

                        {postTab === "Publish" ? (
                          <div className="relative">
                            <div className="flex items-start justify-between gap-3">
                              <div><h4 className="text-3xl font-medium">Today</h4><p className="mt-1 text-sm text-zinc-400">Saturday, 19 December</p></div>
                              <button type="button" onClick={() => { setQueuePaused((value) => !value); showToast(queuePaused ? "Prototype queue resumed" : "Prototype queue paused"); }} className="inline-flex items-center gap-2 pt-2 text-sm font-black text-blue-400">
                                {queuePaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />} {queuePaused ? "Resume queue" : "Pause queue"}
                              </button>
                            </div>
                            <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
                              {["All", "Pick a date", "Pick a range"].map((item) => (
                                <button key={item} type="button" onClick={() => {
                                  if (item === "All") { setPublishFilter("All"); setFilterDays(null); setFilterMode("all"); showToast("Showing every queued item"); }
                                  else setDatePicker({ mode: item === "Pick a date" ? "filter" : "range", day: item === "Pick a date" ? 19 : 0 });
                                }} className={`min-h-10 shrink-0 rounded-xl px-4 text-sm font-black ${(item === "All" && filterMode === "all") || (item === "Pick a date" && filterMode === "filter") || (item === "Pick a range" && filterMode === "range") ? "bg-slate-700" : "border border-zinc-700 text-zinc-300"}`}>{(item === "Pick a date" && filterMode === "filter") || (item === "Pick a range" && filterMode === "range") ? publishFilter : item}</button>
                              ))}
                            </div>
                            <p className="mt-6 flex items-center gap-2 font-black"><span className="h-2.5 w-2.5 rounded-full bg-blue-400" /> Today</p>
                            <div className="mt-3 space-y-3">
                              {queue.filter((item) => !filterDays || ((item.day ?? 19) >= filterDays.from && (item.day ?? 19) <= filterDays.to)).map((item) => (
                                <article key={item.id} className="relative rounded-[1.7rem] bg-[#242527] p-4">
                                  <div className="flex items-center gap-2">
                                    <span className="rounded-xl border border-zinc-600 px-3 py-1.5 text-xs font-black tracking-wide">{item.type.toUpperCase()}</span>
                                    <span className={`rounded-xl px-3 py-1.5 text-xs font-black tracking-wide ${item.status === "Published" ? "bg-emerald-200 text-emerald-950" : "bg-blue-100 text-blue-950"}`}>{item.status === "Queued" ? "SCHEDULED" : item.status.toUpperCase()}</span>
                                    <button type="button" aria-label={`Options for ${item.title}`} onClick={() => setMenuId(menuId === item.id ? null : item.id)} className="ml-auto grid h-9 w-9 place-items-center rounded-full text-zinc-300 hover:bg-white/10 active:scale-95"><MoreVertical className="h-5 w-5" /></button>
                                  </div>
                                  {menuId === item.id ? (
                                    <div className="absolute right-4 top-14 z-30 w-52 overflow-hidden rounded-2xl bg-[#1b1c22] py-2 shadow-2xl ring-1 ring-white/10">
                                      <button type="button" onClick={() => { setQueue((items) => items.filter((entry) => entry.id !== item.id)); setMenuId(null); showToast("Prototype publish complete"); }} className="block w-full px-5 py-3 text-left font-semibold hover:bg-white/5">Publish now</button>
                                      <button type="button" onClick={() => { setMenuId(null); setDatePicker({ mode: "schedule", day: item.day ?? 19, targetId: item.id }); }} className="block w-full px-5 py-3 text-left font-semibold hover:bg-white/5">Update schedule</button>
                                      <button type="button" onClick={() => startEdit(item)} className="block w-full px-5 py-3 text-left font-semibold hover:bg-white/5">Edit</button>
                                      <button type="button" onClick={() => { setQueue((items) => items.filter((entry) => entry.id !== item.id)); setMenuId(null); showToast("Removed from prototype queue"); }} className="block w-full px-5 py-3 text-left font-semibold hover:bg-white/5">Delete</button>
                                    </div>
                                  ) : null}
                                  <p className="mt-3 line-clamp-2 leading-6">{item.title}</p>
                                  {item.media && item.media.length > 0 ? (
                                    item.media.length === 1 ? (
                                      <div className="relative mt-3 overflow-hidden rounded-2xl bg-black">
                                        {item.media[0].type === "video" ? <video src={item.media[0].url} muted playsInline preload="metadata" className="h-44 w-full object-cover" /> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={item.media[0].url} alt={item.media[0].name} className="h-44 w-full object-cover" />}
                                        {item.media[0].type === "video" ? <span className="absolute inset-0 grid place-items-center"><span className="grid h-12 w-12 place-items-center rounded-full bg-black/60"><Play className="h-6 w-6 fill-white text-white" /></span></span> : null}
                                      </div>
                                    ) : (
                                      <div className="mt-3 grid h-44 grid-cols-3 grid-rows-2 gap-1.5 overflow-hidden rounded-2xl">
                                        {item.media.slice(0, 3).map((media, index) => (
                                          <span key={media.url} className={`relative overflow-hidden bg-black ${index === 0 ? "col-span-2 row-span-2" : ""}`}>
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src={media.url} alt={media.name} className="h-full w-full object-cover" />
                                            {index === 2 && item.media!.length > 3 ? <span className="absolute inset-0 grid place-items-center bg-black/45 font-black">+{item.media!.length - 3}</span> : null}
                                          </span>
                                        ))}
                                      </div>
                                    )
                                  ) : (item.photos ?? 0) > 0 ? (
                                    <div className="mt-3 grid h-44 grid-cols-3 grid-rows-2 gap-1.5 overflow-hidden rounded-2xl">
                                      <span className="col-span-2 row-span-2 bg-gradient-to-br from-amber-500 via-rose-500 to-violet-700" />
                                      <span className="bg-gradient-to-br from-blue-600 to-cyan-500" />
                                      <span className="relative grid place-items-center bg-gradient-to-br from-emerald-500 to-teal-700 font-black">{(item.photos ?? 0) > 3 ? `+${(item.photos ?? 0) - 3}` : ""}</span>
                                    </div>
                                  ) : null}
                                  <p className="mt-3 text-sm text-zinc-400">{(item.day ?? 19) === 19 ? "Today" : `${item.day} Dec`} · {item.time}</p>
                                </article>
                              ))}
                              {queue.filter((item) => !filterDays || ((item.day ?? 19) >= filterDays.from && (item.day ?? 19) <= filterDays.to)).length === 0 ? (
                                <div className="py-14 text-center">
                                  <CalendarDays className="mx-auto h-14 w-14 text-blue-400" />
                                  <h5 className="mt-5 text-xl font-black">{filterDays ? "Nothing scheduled for this selection" : "Nothing else is queued up"}</h5>
                                  <button type="button" onClick={() => setPostTab("Create")} className="mt-5 min-h-11 rounded-full bg-blue-400 px-5 font-black text-blue-950">+ Schedule a post</button>
                                </div>
                              ) : null}
                            </div>
                          </div>
                        ) : null}

                        {postTab === "Drafts" ? (
                          <div>
                            <h4 className="text-3xl font-medium">Drafts</h4>
                            <p className="mt-2 text-sm leading-6 text-zinc-400">Posts saved as drafts. Open one to finish it and schedule it, or delete it.</p>
                            {drafts.length === 0 ? (
                              <div className="py-16 text-center">
                                <FilePenLine className="mx-auto h-14 w-14 text-blue-400" />
                                <h5 className="mt-5 text-xl font-black">No drafts yet</h5>
                                <p className="mx-auto mt-2 max-w-[260px] text-sm leading-6 text-zinc-400">Save a post as a draft from Create and it will show up here.</p>
                                <button type="button" onClick={() => setPostTab("Create")} className="mt-6 min-h-11 rounded-full bg-blue-400 px-5 font-black text-blue-950">+ Create a post</button>
                              </div>
                            ) : (
                              <div className="mt-6 space-y-3">
                                {drafts.map((item) => (
                                  <article key={item.id} className="flex items-center gap-3 rounded-3xl bg-[#242527] p-4">
                                    <span className="min-w-0 flex-1"><span className="block truncate font-black">{item.title}</span><span className="text-xs text-zinc-400">{item.type} draft</span></span>
                                    <button type="button" onClick={() => { setCaption(item.title); setPostType(item.type as typeof postType); setPostTab("Create"); }} className="font-black text-blue-400">Open</button>
                                    <button type="button" aria-label={`Delete ${item.title}`} onClick={() => setDrafts((items) => items.filter((entry) => entry.id !== item.id))} className="grid h-9 w-9 place-items-center rounded-full text-zinc-400 hover:bg-white/10"><Trash2 className="h-4 w-4" /></button>
                                  </article>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : null}

                        {postTab === "Insights" ? (
                          <div>
                            <div className="flex items-center justify-between">
                              <h4 className="text-3xl font-medium">Insights</h4>
                              <button type="button" aria-label="Refresh insights" onClick={() => showToast("Prototype insights refreshed")} className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10 active:rotate-180 transition duration-500"><RotateCcw className="h-6 w-6" /></button>
                            </div>
                            <section className="mt-6 rounded-[1.7rem] bg-blue-800 p-5">
                              <p className="text-sm text-blue-100">Approx. total earnings this month</p>
                              <p className="mt-2 text-4xl font-black">$•••</p>
                            </section>
                          </div>
                        ) : null}

                        {postTab === "Connect" ? (
                          <div>
                            <h4 className="text-3xl font-medium">Connect Page</h4>
                            <h5 className="mt-7 text-lg font-black">Connect more pages</h5>
                            <p className="mt-2 text-sm leading-6 text-zinc-400">Sign in with the Facebook account that manages the Page. The app lists your Pages and sends the selected token to the backend.</p>
                            <button type="button" onClick={() => showToast("Facebook sign-in is simulated here")} className="mt-5 min-h-14 w-full rounded-full bg-blue-400 font-black text-blue-950 active:scale-[0.98]">Connect more pages</button>
                            <h5 className="mt-8 text-lg font-black">Connected Pages</h5>
                            <div className="mt-3 space-y-2">
                              {pages.map((page, index) => (
                                <button key={page.name} type="button" onClick={() => { setSelectedPage(index); showToast(`${page.name} selected`); }} className={`flex w-full items-center gap-3 rounded-3xl p-3 text-left transition active:scale-[0.99] ${selectedPage === index ? "bg-blue-500/15 ring-1 ring-blue-400/50" : "hover:bg-white/5"}`}>
                                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${selectedPage === index ? "border-blue-400" : "border-[color-mix(in_srgb,var(--gg-text)_30%,transparent)]"}`}>{selectedPage === index ? <span className="h-3 w-3 rounded-full bg-blue-400" /> : null}</span>
                                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-black ${page.color}`}>{page.initials}</span>
                                  <span className="min-w-0 flex-1"><span className="block truncate font-black">{page.name}</span><span className="text-xs text-zinc-500">ID: ••••••••••••</span></span>
                                  {selectedPage === index ? <Check className="h-5 w-5 text-blue-400" /> : null}
                                </button>
                              ))}
                            </div>
                            <button type="button" onClick={() => showToast("Prototype Pages refreshed")} className="mt-5 min-h-11 rounded-full border border-zinc-700 px-5 font-black text-blue-400 active:scale-95">Refresh pages</button>
                          </div>
                        ) : null}
                      </div>

                      {postTab === "Publish" ? (
                        <button type="button" aria-label="Create a post" onClick={() => setPostTab("Create")} className="absolute bottom-28 right-5 z-20 grid h-16 w-16 place-items-center rounded-[1.4rem] bg-blue-400 text-blue-950 shadow-xl transition active:scale-95">
                          <Plus className="h-8 w-8" />
                        </button>
                      ) : null}
                      {datePicker ? (
                        <div className="absolute inset-0 z-40 flex items-end bg-black/60">
                          <div className="w-full rounded-t-[2rem] bg-[#26262e] px-6 pb-10 pt-6">
                            {datePicker.step === "time" ? (
                              <>
                                {(() => {
                                  const hour24 = datePicker.hour ?? 17;
                                  const minute = datePicker.minute ?? 0;
                                  const field = datePicker.timeField ?? "hour";
                                  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
                                  const isPm = hour24 >= 12;
                                  const values = field === "hour" ? [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
                                  const selectedValue = field === "hour" ? hour12 : Math.round(minute / 5) * 5 % 60;
                                  const selectedIndex = values.indexOf(selectedValue);
                                  const angle = (selectedIndex / 12) * Math.PI * 2 - Math.PI / 2;
                                  const handX = 50 + Math.cos(angle) * 38;
                                  const handY = 50 + Math.sin(angle) * 38;
                                  return (
                                    <>
                                      <div className="flex items-stretch justify-center gap-2">
                                        <button type="button" aria-label="Select hour" onClick={() => setDatePicker({ ...datePicker, timeField: "hour" })} className={`w-24 rounded-2xl py-3 text-5xl font-medium ${field === "hour" ? "bg-blue-800 text-white" : "bg-white/10 text-zinc-200"}`}>{String(hour12).padStart(2, "0")}</button>
                                        <span className="self-center text-4xl font-bold">:</span>
                                        <button type="button" aria-label="Select minute" onClick={() => setDatePicker({ ...datePicker, timeField: "minute" })} className={`w-24 rounded-2xl py-3 text-5xl font-medium ${field === "minute" ? "bg-blue-800 text-white" : "bg-white/10 text-zinc-200"}`}>{String(minute).padStart(2, "0")}</button>
                                        <span className="flex w-14 flex-col overflow-hidden rounded-xl border border-zinc-600 text-sm font-black">
                                          <button type="button" onClick={() => setDatePicker({ ...datePicker, hour: hour24 % 12 })} className={`flex-1 ${!isPm ? "bg-blue-800 text-white" : "text-zinc-300"}`}>AM</button>
                                          <button type="button" onClick={() => setDatePicker({ ...datePicker, hour: (hour24 % 12) + 12 })} className={`flex-1 ${isPm ? "bg-blue-800 text-white" : "text-zinc-300"}`}>PM</button>
                                        </span>
                                      </div>
                                      <div className="relative mx-auto mt-6 aspect-square w-full max-w-[270px] rounded-full bg-white/[0.06]">
                                        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
                                          <line x1="50" y1="50" x2={handX} y2={handY} stroke="#7db4ff" strokeWidth="1.2" />
                                          <circle cx="50" cy="50" r="1.8" fill="#7db4ff" />
                                        </svg>
                                        {values.map((value, index) => {
                                          const itemAngle = (index / 12) * Math.PI * 2 - Math.PI / 2;
                                          const left = 50 + Math.cos(itemAngle) * 38;
                                          const top = 50 + Math.sin(itemAngle) * 38;
                                          const selected = value === selectedValue;
                                          return (
                                            <button
                                              key={value}
                                              type="button"
                                              aria-label={field === "hour" ? `Hour ${value}` : `Minute ${value}`}
                                              onClick={() => {
                                                if (field === "hour") setDatePicker({ ...datePicker, hour: (value % 12) + (isPm ? 12 : 0), timeField: "minute" });
                                                else setDatePicker({ ...datePicker, minute: value });
                                              }}
                                              style={{ left: `${left}%`, top: `${top}%` }}
                                              className={`absolute grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-base ${selected ? "bg-blue-400 font-black text-blue-950" : "text-zinc-100 hover:bg-white/10"}`}
                                            >
                                              {value}
                                            </button>
                                          );
                                        })}
                                      </div>
                                      <div className="mt-6 flex justify-end gap-8 font-black text-blue-400">
                                        <button type="button" onClick={() => setDatePicker({ ...datePicker, step: "date" })}>Cancel</button>
                                        <button type="button" onClick={() => {
                                          const time = `${String(hour24).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
                                          setSchedule(`${time}, ${datePicker.day} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][datePicker.month ?? 11]}`);
                                          if (datePicker.targetId !== undefined) setQueue((items) => items.map((item) => item.id === datePicker.targetId ? { ...item, time, day: datePicker.day } : item));
                                          setDatePicker(null);
                                          showToast("Prototype schedule updated");
                                        }}>Set time</button>
                                      </div>
                                    </>
                                  );
                                })()}
                              </>
                            ) : (
                              <>
                            {(() => {
                              const month = datePicker.month ?? 11;
                              const year = datePicker.year ?? 2026;
                              const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
                              const moveMonth = (delta: number) => {
                                const next = new Date(year, month + delta, 1);
                                setDatePicker({ ...datePicker, month: next.getMonth(), year: next.getFullYear(), monthMenu: false });
                              };
                              return (
                                <>
                            <p className="text-sm text-zinc-400">{datePicker.mode === "range" ? (datePicker.day === 0 ? "Select start date" : datePicker.endDay === undefined ? "Select end date" : "Select date range") : "Select date"}</p>
                            <div className="mt-2 flex items-center justify-between">
                              <p className="text-3xl font-medium">{datePicker.mode === "range" && datePicker.endDay !== undefined ? `${monthNames[month].slice(0, 3)} ${Math.min(datePicker.day, datePicker.endDay)} to ${Math.max(datePicker.day, datePicker.endDay)}` : datePicker.day === 0 ? `${monthNames[month]} ${year}` : `${monthNames[month].slice(0, 3)} ${datePicker.day}, ${year}`}</p>
                              <Pencil className="h-6 w-6 text-zinc-300" />
                            </div>
                            <div className="relative mt-5 flex items-center justify-between border-t border-zinc-700 pt-4">
                              <button type="button" onClick={() => setDatePicker({ ...datePicker, monthMenu: !datePicker.monthMenu })} className="flex items-center gap-1 font-semibold">{monthNames[month]} {year} <ChevronDown className="h-5 w-5" /></button>
                              <span className="flex gap-2 text-zinc-300">
                                <button type="button" aria-label="Previous month" onClick={() => moveMonth(-1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10 active:scale-95"><ChevronLeft className="h-6 w-6" /></button>
                                <button type="button" aria-label="Next month" onClick={() => moveMonth(1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10 active:scale-95"><ChevronRight className="h-6 w-6" /></button>
                              </span>
                              {datePicker.monthMenu ? (
                                <div className="absolute left-0 top-12 z-10 w-56 rounded-2xl bg-[#1b1c22] p-3 shadow-2xl ring-1 ring-white/10">
                                  <div className="flex items-center justify-between">
                                    <button type="button" aria-label="Previous year" onClick={() => setDatePicker({ ...datePicker, year: year - 1 })} className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/10"><ChevronLeft className="h-5 w-5" /></button>
                                    <span className="font-black">{year}</span>
                                    <button type="button" aria-label="Next year" onClick={() => setDatePicker({ ...datePicker, year: year + 1 })} className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/10"><ChevronRight className="h-5 w-5" /></button>
                                  </div>
                                  <div className="mt-2 grid grid-cols-3 gap-1">
                                    {monthNames.map((name, index) => (
                                      <button key={name} type="button" onClick={() => setDatePicker({ ...datePicker, month: index, monthMenu: false })} className={`rounded-full px-2 py-1.5 text-xs font-black ${index === month ? "bg-blue-400 text-blue-950" : "hover:bg-white/10"}`}>{name.slice(0, 3)}</button>
                                    ))}
                                  </div>
                                </div>
                              ) : null}
                            </div>
                                </>
                              );
                            })()}
                            <div className="mt-4 grid grid-cols-7 text-center text-sm">
                              {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => <span key={index} className="py-2 font-semibold">{day}</span>)}
                              {Array.from({ length: new Date(datePicker.year ?? 2026, datePicker.month ?? 11, 1).getDay() }).map((_, index) => <span key={`blank-${index}`} />)}
                              {Array.from({ length: new Date(datePicker.year ?? 2026, (datePicker.month ?? 11) + 1, 0).getDate() }).map((_, index) => {
                                const day = index + 1;
                                const selected = datePicker.day === day || datePicker.endDay === day;
                                const inRange = datePicker.mode === "range" && datePicker.endDay !== undefined && day > Math.min(datePicker.day, datePicker.endDay) && day < Math.max(datePicker.day, datePicker.endDay);
                                return (
                                  <button key={day} type="button" disabled={new Date(datePicker.year ?? 2026, datePicker.month ?? 11, day) < new Date(2026, 11, 19)} onClick={() => {
                                    if (datePicker.mode === "range" && datePicker.day === 0) setDatePicker({ ...datePicker, day });
                                    else if (datePicker.mode === "range" && datePicker.endDay === undefined && day !== datePicker.day) setDatePicker({ ...datePicker, endDay: day });
                                    else if (datePicker.mode === "range") setDatePicker({ ...datePicker, day, endDay: undefined });
                                    else setDatePicker({ ...datePicker, day });
                                  }} className={`mx-auto grid h-10 w-10 place-items-center rounded-full ${selected ? "bg-blue-400 font-black text-blue-950" : inRange ? "bg-blue-400/25 text-blue-100" : day === 19 && (datePicker.month ?? 11) === 11 && (datePicker.year ?? 2026) === 2026 ? "text-blue-400 ring-1 ring-blue-400" : new Date(datePicker.year ?? 2026, datePicker.month ?? 11, day) < new Date(2026, 11, 19) ? "text-zinc-600" : "hover:bg-white/10"}`}>{day}</button>
                                );
                              })}
                            </div>
                            <div className="mt-6 flex justify-end gap-8 font-black text-blue-400">
                              <button type="button" onClick={() => setDatePicker(null)}>Cancel</button>
                              <button type="button" onClick={() => {
                                if (datePicker.mode === "schedule") {
                                  const [hour, minute] = schedule.split(",")[0].split(":").map(Number);
                                  setDatePicker({ ...datePicker, step: "time", hour: hour || 17, minute: minute || 0 });
                                  return;
                                }
                                if (datePicker.mode === "filter") { setPublishFilter(`Dec ${datePicker.day}`); setFilterDays({ from: datePicker.day, to: datePicker.day }); setFilterMode("filter"); }
                                else if (datePicker.endDay !== undefined) { setPublishFilter(`Dec ${Math.min(datePicker.day, datePicker.endDay)} to ${Math.max(datePicker.day, datePicker.endDay)}`); setFilterDays({ from: Math.min(datePicker.day, datePicker.endDay), to: Math.max(datePicker.day, datePicker.endDay) }); setFilterMode("range"); }
                                else { setPublishFilter(`Dec ${datePicker.day}`); setFilterDays({ from: datePicker.day, to: datePicker.day }); setFilterMode("range"); }
                                setDatePicker(null);
                                showToast("Prototype date applied");
                              }}>Apply</button>
                            </div>
                              </>
                            )}
                          </div>
                        </div>
                      ) : null}
                      <nav className="absolute inset-x-0 bottom-0 z-20 grid grid-cols-4 bg-[#1d1e20] px-2 pb-7 pt-2" aria-label="Post Scheduler prototype">
                        {([
                          { label: "Create", icon: Plus },
                          { label: "Publish", icon: CalendarDays },
                          { label: "Drafts", icon: FilePenLine },
                          { label: "Insights", icon: ChartColumn },
                        ] as const).map((item) => {
                          const Icon = item.icon;
                          const active = postTab === item.label;
                          return (
                            <button key={item.label} type="button" aria-pressed={active} onClick={() => setPostTab(item.label)} className="flex flex-col items-center gap-1 py-1 text-[11px] font-bold text-zinc-300 transition active:scale-95">
                              <span className={`grid h-9 w-14 place-items-center rounded-full ${active ? "bg-slate-700 text-white" : ""}`}><Icon className="h-5 w-5" /></span>
                              {item.label}
                            </button>
                          );
                        })}
                      </nav>
                    </div>
                  </motion.div>
  );
}
