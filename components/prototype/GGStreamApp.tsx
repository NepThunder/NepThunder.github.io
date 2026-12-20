"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Pause, Play, Send, Video, X } from "lucide-react";
import { Segmented, Label, formatClock } from "./shared";
import { ggFamilies } from "./data";
import type { GGStreamState } from "./hooks/useGGStreamState";

export function GGStreamApp({ gg, showToast }: { gg: GGStreamState; showToast: (message: string) => void }) {
  const { bitrate, bitrateError, bitrateHint, chatDrag, chatExpanded, chatOpacity, chatPos, chatVisible, codec, connectMethod, diagnostics, fps, ggFamily, ggLive, ggMode, ggRecording, ggSettings, ggTheme, ggVars, liveChat, liveSeconds, liveStats, livestreamScreen, orientation, privacy, quality, recordBitrate, recordOrientation, recordSeconds, recordSound, resolution, selectedStream, setBitrate, setChatExpanded, setChatOpacity, setChatPos, setChatVisible, setCodec, setConnectMethod, setDiagnostics, setFps, setGgFamily, setGgLive, setGgRecording, setGgSettings, setGgTheme, setLiveChat, setLiveSeconds, setLivestreamScreen, setOrientation, setPrivacy, setQuality, setRecordBitrate, setRecordOrientation, setRecordSeconds, setRecordSound, setResolution, setSelectedStream, setSound, setSource, setStreamTitle, sound, source, streamTitle, switchGgMode } = gg;
  return (
                  <motion.div
                    key="ggstream"
                    initial={{ opacity: 0, x: 36, rotateY: -8 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    exit={{ opacity: 0, x: -36, rotateY: 8 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                    style={ggVars as React.CSSProperties}
                  >
                    <div className="prototype-scroll h-full overflow-y-auto bg-[var(--gg-bg)] px-4 pb-12 pt-11 text-[var(--gg-text)]">
                      <header className="flex items-center justify-between gap-3">
                        <button type="button" aria-label="Open GGStream settings" onClick={() => setGgSettings(true)} className="grid h-11 w-11 place-items-center rounded-full transition hover:bg-[var(--gg-card2)] active:scale-95">
                          <Menu className="h-6 w-6" />
                        </button>
                        <button type="button" aria-label={`GGStream theme ${ggFamilies[ggFamily].name}. Tap to change theme`} onClick={() => { const next = (ggFamily + 1) % ggFamilies.length; setGgFamily(next); showToast(`${ggFamilies[next].name} theme`); }} className="rounded-2xl bg-[var(--gg-accent)] px-4 py-2.5 font-black text-[var(--gg-on-accent)] shadow-lg transition active:scale-95 active:bg-[var(--gg-accent-dark)]">GGStream</button>
                        <span className={`rounded-full px-4 py-3 text-xs font-black ${ggLive || ggRecording ? "bg-[var(--gg-live-dark)] text-white" : "bg-[var(--gg-card)] text-[var(--gg-muted)]"}`}>
                          {ggLive ? "● LIVE" : ggRecording ? "● REC" : "YouTube"}
                        </span>
                      </header>

                      <div className="mt-4">
                        <Segmented options={["Live stream", "Recording"] as const} value={ggMode} onChange={switchGgMode} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small />
                      </div>

                      {ggMode === "Live stream" && !ggLive ? (
                        <div className="mt-2.5 space-y-2.5">
                          <section className="rounded-[1.7rem] bg-[var(--gg-card)] p-3.5">
                            <h4 className="text-lg font-black">Ready to go live</h4>
                            <p className="mt-1 text-sm leading-5 text-[var(--gg-muted)]">Your screen will be captured. Start your game after going live.</p>
                          </section>
                          <div><Label>Quality</Label><Segmented options={["720p60", "1080p30"] as const} value={quality} onChange={setQuality} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small /></div>
                          <div><Label>Orientation</Label><Segmented options={["Horizontal", "Vertical"] as const} value={orientation} onChange={setOrientation} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small /></div>
                          <div>
                            <Label>Bitrate (Kbps)</Label><input aria-label="Stream bitrate" type="number" inputMode="numeric" value={bitrate} onChange={(event) => setBitrate(Number(event.target.value))} className="min-h-12 w-full rounded-2xl bg-[var(--gg-card2)] px-4 font-bold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />{bitrateHint ? <p className="mt-2 text-xs font-bold leading-5 text-[var(--gg-live)]">{bitrateHint}</p> : null}
                          </div>
                          <div><Label>Source</Label><Segmented options={["Game (screen)", "Camera"] as const} value={source} onChange={setSource} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small /></div>
                          <div><Label>Sound</Label><Segmented options={["Internal + Mic", "Internal only", "Mic only"] as const} value={sound} onChange={setSound} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small /></div>
                          <div>
                            <Label>How to connect</Label>
                            <div className={`rounded-[1.7rem] border-2 p-4 ${connectMethod === "youtube" ? "border-[var(--gg-accent)] bg-[var(--gg-card)]" : "border-[color-mix(in_srgb,var(--gg-text)_14%,transparent)] bg-[var(--gg-card)]"}`}>
                              <button type="button" onClick={() => setConnectMethod("youtube")} className="flex w-full items-start justify-between text-left">
                                <span><span className="block text-lg font-black">Connect to YouTube</span><span className="mt-1 block text-sm leading-5 text-[var(--gg-muted)]">Sign in once and the app creates the livestream and handles the stream key.</span></span>
                                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 ${connectMethod === "youtube" ? "border-[var(--gg-accent)]" : "border-[color-mix(in_srgb,var(--gg-text)_30%,transparent)]"}`}>{connectMethod === "youtube" ? <span className="h-3.5 w-3.5 rounded-full bg-[var(--gg-accent)]" /> : null}</span>
                              </button>
                              {connectMethod === "youtube" ? (
                                <div className="mt-4 space-y-3">
                                  <div><p className="font-black">Livestream</p><p className="mt-1 text-sm text-[var(--gg-muted)]">{selectedStream ? `${selectedStream} · Public` : "No livestream selected yet. Pick a scheduled stream or create a new one to go live."}</p></div>
                                  <button type="button" onClick={() => setLivestreamScreen("scheduled")} className="min-h-12 w-full rounded-2xl bg-[var(--gg-card2)] font-black active:scale-[0.98]">{selectedStream ? "Show all" : "Select or create a livestream"}</button>
                                  <div className="flex items-center gap-3">
                                    <span className="grid h-11 w-11 place-items-center rounded-full bg-zinc-700 font-black">P</span>
                                    <span className="min-w-0 flex-1"><span className="block truncate font-black">Pixel Play</span><span className="block text-xs text-[var(--gg-muted)]">@pixelplay</span></span>
                                    <span className="text-right text-xs font-black text-[var(--gg-accent-text)]">Switch channel<br /><span className="mt-2 inline-block">Disconnect</span></span>
                                  </div>
                                  <div className="flex items-center justify-between gap-3"><span className="font-black">Live chat</span><div className="w-32"><Segmented options={["On", "Off"] as const} value={liveChat} onChange={setLiveChat} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small /></div></div>
                                </div>
                              ) : null}
                            </div>
                            <div className={`mt-3 rounded-[1.7rem] border-2 p-4 ${connectMethod === "rtmp" ? "border-[var(--gg-accent)] bg-[var(--gg-card)]" : "border-[color-mix(in_srgb,var(--gg-text)_14%,transparent)] bg-[var(--gg-card)]"}`}>
                              <button type="button" onClick={() => setConnectMethod("rtmp")} className="flex w-full items-start justify-between text-left">
                                <span><span className="block text-lg font-black">RTMP</span><span className="mt-1 block text-sm leading-5 text-[var(--gg-muted)]">Paste your own RTMP URL and stream key. No sign-in needed.</span></span>
                                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 ${connectMethod === "rtmp" ? "border-[var(--gg-accent)]" : "border-[color-mix(in_srgb,var(--gg-text)_30%,transparent)]"}`}>{connectMethod === "rtmp" ? <span className="h-3.5 w-3.5 rounded-full bg-[var(--gg-accent)]" /> : null}</span>
                              </button>
                              {connectMethod === "rtmp" ? (
                                <div className="mt-4 space-y-3">
                                  <div><Label>YouTube RTMP URL</Label><input defaultValue="rtmps://a.rtmps.youtube.com/live2" className="min-h-12 w-full rounded-2xl bg-[var(--gg-card2)] px-4 text-sm font-bold outline-none" /></div>
                                  <div><Label>Stream key</Label><input type="password" defaultValue="prototype-stream-key" className="min-h-12 w-full rounded-2xl bg-[var(--gg-card2)] px-4 font-bold outline-none" /><p className="mt-2 text-xs text-[var(--gg-muted)]">Your key stays on this device.</p></div>
                                </div>
                              ) : null}
                            </div>
                          </div>
                          <p className="pt-2 text-center text-xs font-bold text-[var(--gg-accent-text)]">Terms of Service · Privacy Policy</p>
                        </div>
                      ) : null}

                      {livestreamScreen ? (
                        <div className="absolute inset-0 z-30 overflow-y-auto bg-[var(--gg-bg)] px-4 pb-32 pt-14">
                          <div className="flex items-center gap-4"><button type="button" onClick={() => setLivestreamScreen(null)} className="font-black text-[var(--gg-accent-text)]">‹ Back</button><h4 className="flex-1 text-center text-xl font-black">Livestream</h4><span className="w-12" /></div>
                          <div className="mt-6"><Segmented options={["Scheduled", livestreamScreen === "change" ? "Change details" : "Create new"] as const} value={livestreamScreen === "scheduled" ? "Scheduled" : livestreamScreen === "change" ? "Change details" : "Create new"} onChange={(value) => setLivestreamScreen(value === "Scheduled" ? "scheduled" : livestreamScreen === "change" ? "change" : "create")} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small /></div>
                          {livestreamScreen === "scheduled" ? (
                            <section className="mt-5 rounded-[1.7rem] bg-[var(--gg-card)] p-4">
                              <h5 className="text-lg font-black">Scheduled livestreams</h5><p className="mt-1 text-sm text-[var(--gg-muted)]">Pick one to go live with.</p>
                              {selectedStream ? (
                                <div className="mt-4 rounded-3xl bg-[var(--gg-card2)] p-4"><p className="font-black">{selectedStream}</p><p className="mt-1 text-sm text-[var(--gg-muted)]">Dec 19, 7:52 PM<br />ready · Public</p><div className="mt-4 flex gap-5 text-sm font-black"><span className="text-[var(--gg-muted)]">Current</span><button type="button" onClick={() => { setStreamTitle(selectedStream ?? "Test"); setLivestreamScreen("change"); }}>Change</button><button type="button" onClick={() => setSelectedStream(null)} className="text-[var(--gg-live)]">Delete</button></div></div>
                              ) : <p className="mt-5 text-sm text-[var(--gg-muted)]">No scheduled or live livestreams on YouTube yet.</p>}
                            </section>
                          ) : (
                            <div className="mt-5 space-y-4">
                              <div><Label>Title</Label><input value={streamTitle} onChange={(event) => setStreamTitle(event.target.value)} placeholder="Live stream" className="min-h-12 w-full rounded-2xl bg-[var(--gg-card2)] px-4 font-bold outline-none placeholder:text-[var(--gg-muted)]" /></div>
                              <div><Label>Description</Label><textarea placeholder="Say something about the stream" className="min-h-24 w-full rounded-2xl bg-[var(--gg-card2)] px-4 py-3 font-bold outline-none placeholder:text-[var(--gg-muted)]" /></div>
                              <div><Label>Privacy</Label><Segmented options={["Public", "Unlisted", "Private"] as const} value={privacy} onChange={setPrivacy} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small /></div>
                              <div><Label>Thumbnail (optional)</Label>
                                {livestreamScreen === "change" ? <div className="mb-3 grid h-36 place-items-center rounded-3xl bg-gradient-to-br from-slate-800 via-blue-950 to-black text-sm font-black text-white/70">Thumbnail preview</div> : null}
                                <button type="button" onClick={() => showToast("Prototype thumbnail picker")} className="min-h-12 w-full rounded-2xl bg-[var(--gg-card2)] font-black">{livestreamScreen === "change" ? "Change thumbnail" : "Pick a thumbnail"}</button>
                                <p className="mt-2 text-xs leading-5 text-[var(--gg-muted)]">{livestreamScreen === "change" ? "JPG or PNG, under 50 MB. Leave it to keep the current thumbnail." : "JPG or PNG, under 50 MB. If you skip it, YouTube picks a frame from the stream."}</p></div>
                              <button type="button" onClick={() => { setSelectedStream(streamTitle.trim() || "Test"); setLivestreamScreen("scheduled"); showToast(livestreamScreen === "change" ? "Prototype changes saved" : "Prototype livestream created"); }} className="min-h-14 w-full rounded-3xl bg-[var(--gg-accent)] font-black text-[var(--gg-on-accent)] transition active:bg-[var(--gg-accent-dark)]">{livestreamScreen === "change" ? "Save changes" : "Create"}</button>
                            </div>
                          )}
                        </div>
                      ) : null}

                      {ggMode === "Live stream" && ggLive ? (
                        <div className="mt-5 space-y-4">
                          <section className="rounded-[1.7rem] bg-[var(--gg-card)] p-4">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h4 className="text-xl font-black">You&apos;re live</h4>
                                <p className="mt-2 text-sm leading-6 text-[var(--gg-muted)]">
                                  Streaming {source === "Camera" ? "your camera" : "your screen"} to YouTube · {quality === "720p60" ? "1280×720 @ 60fps" : "1920×1080 @ 30fps"}
                                </p>
                              </div>
                              <span className="rounded-full bg-red-500/15 px-3 py-1 text-xs font-black text-red-400">{formatClock(liveSeconds)}</span>
                            </div>
                            <dl className="mt-6 grid grid-cols-3 gap-x-3 gap-y-6 text-sm">
                              {[
                                ["Status", "LIVE"],
                                ["Sent", liveStats.sent],
                                ["Audio frames", liveStats.audioFrames.toLocaleString()],
                                ["Video frames", liveStats.videoFrames.toLocaleString()],
                                ["Dropped", "0"],
                                ["Reconnects", "0"],
                                ["Bitrate", `${bitrate} Kbps`],
                                ["Orientation", orientation],
                                ["Sound", sound],
                              ].map(([label, value]) => (
                                <div key={label} className="min-w-0">
                                  <dt className="truncate text-[11px] text-[var(--gg-muted)]">{label}</dt>
                                  <dd className="mt-1 truncate font-black">{value}</dd>
                                </div>
                              ))}
                            </dl>
                          </section>
                          <p className="text-center text-xs font-bold text-[var(--gg-accent-text)]">Terms of Service · Privacy Policy</p>
                        </div>
                      ) : null}

                      {ggMode === "Recording" ? (
                        <div className="mt-2.5 space-y-2.5">
                          <section className="rounded-[1.7rem] bg-[var(--gg-card)] p-4">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h4 className="text-xl font-black">{ggRecording ? "Recording" : "Ready to record"}</h4>
                                <p className="mt-1 text-sm leading-5 text-[var(--gg-muted)]">Saves a video to Movies/LiveStream. No need to go live.</p>
                              </div>
                              {ggRecording ? <span className="rounded-full bg-red-500/15 px-3 py-1 text-xs font-black text-red-400">● {formatClock(recordSeconds)}</span> : null}
                            </div>
                            {ggRecording ? <dl className="mt-5 grid grid-cols-3 gap-3 text-sm"><div><dt className="text-[11px] text-[var(--gg-muted)]">Duration</dt><dd className="mt-1 font-black">{formatClock(recordSeconds)}</dd></div><div><dt className="text-[11px] text-[var(--gg-muted)]">File size</dt><dd className="mt-1 font-black">{(recordBitrate * recordSeconds / 8).toFixed(1)} MB</dd></div><div><dt className="text-[11px] text-[var(--gg-muted)]">Source</dt><dd className="mt-1 font-black">Screen</dd></div></dl> : null}
                          </section>
                          {!ggRecording ? (<>
                          <div><Label>Resolution</Label><Segmented options={["720p", "1080p", "1440p", "Native"] as const} value={resolution} onChange={setResolution} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small /></div>
                          <p className="-mt-3 text-xs leading-5 text-[var(--gg-muted)]">Native records at your phone&apos;s screen resolution.</p>
                          <div><Label>Orientation</Label><Segmented options={["Auto", "Portrait", "Landscape"] as const} value={recordOrientation} onChange={setRecordOrientation} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small /></div>
                          <div><Label>Frame rate</Label><Segmented options={["60 fps", "30 fps"] as const} value={fps} onChange={setFps} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small /></div>
                          <div>
                            <Label>Bitrate</Label>
                            <div className="relative z-10 mt-2 flex items-center gap-3 rounded-[1.4rem] bg-[var(--gg-card)] px-4 py-2">
                              <div className="relative h-12 flex-1 cursor-pointer touch-none select-none" role="slider" aria-label="Recording bitrate" aria-valuemin={4} aria-valuemax={16} aria-valuenow={recordBitrate} tabIndex={0}
                                  onKeyDown={(event) => { if (event.key === "ArrowRight" || event.key === "ArrowUp") setRecordBitrate(Math.min(16, recordBitrate + 1)); if (event.key === "ArrowLeft" || event.key === "ArrowDown") setRecordBitrate(Math.max(4, recordBitrate - 1)); }}
                                  onPointerDown={(event) => { const el = event.currentTarget; el.setPointerCapture(event.pointerId); const update = (clientX: number) => { const rect = el.getBoundingClientRect(); const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width)); setRecordBitrate(Math.round(4 + ratio * 12)); }; update(event.clientX); const move = (e: PointerEvent) => update(e.clientX); const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); }; window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); }}>
                                <div className="absolute left-0 right-0 top-1/2 flex -translate-y-1/2 items-center">
                                  <div className="relative h-[14px] rounded-full bg-[var(--gg-accent)]" style={{ width: `${((recordBitrate - 4) / 12) * 100}%` }}>
                                    {Array.from({ length: 13 }, (_, i) => 4 + i).filter((v) => v < recordBitrate).map((v) => (
                                      <span key={v} className="absolute top-1/2 h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90" style={{ left: `${((v - 4) / Math.max(recordBitrate - 4, 1)) * 100}%` }} />
                                    ))}
                                  </div>
                                  <div className="relative mx-[7px] h-[14px] flex-1 rounded-full bg-[var(--gg-card2)]">
                                    {Array.from({ length: 13 }, (_, i) => 4 + i).filter((v) => v > recordBitrate).map((v) => (
                                      <span key={v} className="absolute top-1/2 h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gg-accent)]" style={{ left: `${((v - recordBitrate) / Math.max(16 - recordBitrate, 1)) * 100}%` }} />
                                    ))}
                                  </div>
                                </div>
                                <div className="absolute top-1/2 h-9 w-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gg-accent)]" style={{ left: `${((recordBitrate - 4) / 12) * 100}%` }} />
                              </div>
                              <span className="shrink-0 text-sm font-black text-[var(--gg-accent-text)]">{recordBitrate} Mbps</span>
                            </div>
                          </div>
                          <div><Label>Codec</Label><Segmented options={["H.264", "H.265"] as const} value={codec} onChange={setCodec} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small /><p className="mt-2 text-xs text-[var(--gg-muted)]">For smaller video sizes.</p></div>
                          <div><Label>Sound</Label><Segmented options={["Internal + Mic", "Internal only", "Mic only"] as const} value={recordSound} onChange={setRecordSound} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small /></div>
                          <div><Label>Save to</Label><button type="button" onClick={() => showToast("Prototype folder picker")} className="flex min-h-12 w-full items-center justify-between rounded-2xl bg-[var(--gg-card)] px-4 font-black">Movies/LiveStream <span className="text-[var(--gg-accent-text)]">Change</span></button></div>
                          
                          </>) : null}
                          <p className="pt-2 text-center text-xs font-bold text-[var(--gg-accent-text)]">Terms of Service · Privacy Policy</p>
                        </div>
                      ) : null}
                    <div className="mt-5">
                      {ggMode === "Live stream" ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (ggLive) {
                              setGgLive(false);
                              showToast("Prototype stream stopped");
                            } else if (connectMethod === "youtube" && !selectedStream) {
                              setLivestreamScreen("scheduled");
                            } else {
                              setLiveSeconds(0);
                              setGgLive(true);
                              setChatExpanded(false);
                              setChatVisible(true);
                              setChatPos({ x: 0, y: 0 });
                              showToast("Prototype stream started");
                            }
                          }}
                          disabled={!ggLive && Boolean(bitrateError)}
                          className={`flex min-h-14 w-full items-center justify-center gap-2 rounded-3xl font-black shadow-xl transition active:scale-[0.98] ${ggLive ? "bg-[var(--gg-card)] text-[var(--gg-accent-text)]" : bitrateError ? "cursor-not-allowed bg-[var(--gg-accent)]/35 text-[var(--gg-muted)]" : "bg-[var(--gg-accent)] text-[var(--gg-on-accent)] active:bg-[var(--gg-accent-dark)]"}`}
                        >
                          {!ggLive && bitrateError ? bitrateError : <>{ggLive ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 fill-current" />}{ggLive ? "Stop streaming" : connectMethod === "rtmp" ? "Go live via RTMP" : selectedStream ? "Go live" : "Set up livestream to go live"}</>}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            if (ggRecording) {
                              setGgRecording(false);
                              showToast("Prototype recording saved");
                            } else {
                              setRecordSeconds(0);
                              setGgRecording(true);
                              showToast("Prototype recording started");
                            }
                          }}
                          className={`flex min-h-14 w-full items-center justify-center gap-2 rounded-3xl font-black shadow-xl transition active:scale-[0.98] ${ggRecording ? "bg-[var(--gg-card)] text-[var(--gg-accent-text)]" : "bg-[var(--gg-accent)] text-[var(--gg-on-accent)] active:bg-[var(--gg-accent-dark)]"}`}
                        >
                          <Video className="h-5 w-5" /> {ggRecording ? "Stop recording" : "Record"}
                        </button>
                      )}
                    </div>
                    </div>


                    {ggLive && chatVisible ? (
                      <div
                        className="absolute z-30 touch-none select-none"
                        style={{ right: 16 - chatPos.x, bottom: 104 - chatPos.y, width: chatExpanded ? 272 : undefined }}
                        onPointerDown={(event) => { chatDrag.current = { startX: event.clientX, startY: event.clientY, baseX: chatPos.x, baseY: chatPos.y, moved: false }; event.currentTarget.setPointerCapture(event.pointerId); }}
                        onPointerMove={(event) => { if (!chatDrag.current) return; const dx = event.clientX - chatDrag.current.startX; const dy = event.clientY - chatDrag.current.startY; if (Math.abs(dx) + Math.abs(dy) > 6) chatDrag.current.moved = true; setChatPos({ x: Math.max(chatExpanded ? -24 : -180, Math.min(0, chatDrag.current.baseX + dx)), y: Math.max(chatExpanded ? -230 : -460, Math.min(0, chatDrag.current.baseY + dy)) }); }}
                        onPointerUp={() => { const moved = chatDrag.current?.moved; chatDrag.current = null; if (!moved && !chatExpanded) setChatExpanded(true); }}
                      >
                        {chatExpanded ? (
                          <section className="rounded-[1.7rem] bg-black p-4 text-white shadow-2xl ring-1 ring-white/20" style={{ opacity: Math.max(0.35, chatOpacity / 100) }}>
                            <div className="flex cursor-grab items-center justify-between active:cursor-grabbing"><p className="text-xs font-black"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--gg-live)]" />Live</p><button type="button" aria-label="Minimize chat" onPointerDown={(event) => event.stopPropagation()} onClick={() => setChatExpanded(false)} className="grid h-9 w-9 place-items-center rounded-full bg-white/10"><ChevronDown className="h-5 w-5" /></button></div>
                            <p className="mt-2 text-xs text-zinc-400">Connected to live chat</p>
                            <div className="mt-10 space-y-2 text-sm">
                              <p><b className="text-red-300">Pixel Play:</b> Test 1</p>
                              {liveSeconds > 4 ? <p><b className="text-violet-300">John:</b> that lord steal was clean</p> : null}
                              {liveSeconds > 9 ? <p><b className="text-emerald-300">Sia:</b> gg wp, next match ranked?</p> : null}
                            </div>
                            <div className="mt-4 flex items-center gap-2 border-t border-white/15 pt-3" onPointerDown={(event) => event.stopPropagation()}><input placeholder="Chat..." className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500" /><Send className="h-5 w-5 shrink-0" /></div>
                          </section>
                        ) : (
                          <div className="flex cursor-grab items-center gap-2 whitespace-nowrap rounded-full bg-black px-4 py-2.5 font-black text-white shadow-2xl ring-1 ring-white/20 active:cursor-grabbing">
                            <span className="h-2.5 w-2.5 rounded-full bg-[var(--gg-live)]" /> {liveSeconds > 2 ? `${128 + Math.floor(liveSeconds / 6)}` : "Chat"}
                          </div>
                        )}
                      </div>
                    ) : null}

                    <AnimatePresence>
                      {ggSettings ? (
                        <>
                          <motion.button type="button" aria-label="Close settings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setGgSettings(false)} className="absolute inset-0 z-30 bg-black/55" />
                          <motion.aside initial={{ x: "-105%" }} animate={{ x: 0 }} exit={{ x: "-105%" }} transition={{ type: "spring", stiffness: 260, damping: 28 }} className="prototype-scroll absolute inset-y-0 left-0 z-40 w-[88%] overflow-y-auto bg-[var(--gg-bg)] p-5 pt-14 text-[var(--gg-text)] shadow-2xl">
                            <div className="flex items-center justify-between">
                              <h4 className="text-2xl font-black">Settings</h4>
                              <button type="button" aria-label="Close settings panel" onClick={() => setGgSettings(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10"><X className="h-6 w-6" /></button>
                            </div>
                            <div className="mt-8 space-y-7">
                              <div><Label>Appearance</Label><Segmented options={["Dark", "Light"] as const} value={ggTheme} onChange={setGgTheme} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" /></div>
                              <div>
                                <div className="mb-2 flex justify-between"><Label>Chat background opacity</Label><span className="text-xs font-black text-[var(--gg-accent-text)]">{chatOpacity}%</span></div>
                                <input aria-label="Chat background opacity" type="range" min="20" max="100" step="5" value={chatOpacity} onChange={(event) => setChatOpacity(Number(event.target.value))} className="w-full accent-[var(--gg-accent)]" />
                                <div className="mt-4 rounded-3xl bg-gradient-to-br from-emerald-950 via-zinc-900 to-blue-950 p-4">
                                  <div className="rounded-2xl bg-black p-4 text-sm text-white" style={{ opacity: Math.max(0.35, chatOpacity / 100) }}>
                                    <p className="text-xs font-black">● 128</p>
                                    <p className="mt-3"><b className="text-violet-300">John:</b> that lord steal was clean</p>
                                    <p className="mt-2"><b className="text-red-300">Tom:</b> one more win for mythic</p>
                                  </div>
                                </div>
                              </div>
                              <div>
                                <Label>Diagnostics</Label>
                                <div className="flex items-center justify-between gap-3">
                                  <span className="text-sm font-bold">Save diagnostic logs</span>
                                  <div className="w-32"><Segmented options={["On", "Off"] as const} value={diagnostics} onChange={setDiagnostics} base="bg-[var(--gg-card2)] text-[var(--gg-muted)]" small /></div>
                                </div>
                                <button type="button" onClick={() => showToast("Prototype logs are ready to share")} className="mt-4 min-h-12 w-full rounded-2xl bg-[var(--gg-card)] font-black transition active:scale-[0.98]">Share diagnostic logs</button>
                              </div>
                            </div>
                          </motion.aside>
                        </>
                      ) : null}
                    </AnimatePresence>
                  </motion.div>
  );
}
