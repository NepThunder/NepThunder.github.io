"use client";

import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  ChevronRight,
  ContactRound,
  Download,
  Volume2,
  Pause,
  Grid3X3,
  Delete,
  EllipsisVertical,
  Globe,
  House,
  Image as ImageIcon,
  LoaderCircle,
  Lock,
  MessageCircle,
  Mic,
  Phone,
  Plus,
  RotateCw,
  Search,
  Send,
  Star,
  SwitchCamera,
  Trash2,
  Play,
  Video,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

export type AndroidAppId = "phone" | "camera" | "messages" | "contacts" | "chrome";

const shell =
  "absolute inset-0 overflow-hidden bg-[#f8f9fa] text-zinc-900";
const appBar =
  "flex items-center gap-3 bg-white px-5 pb-4 pt-12 shadow-[0_1px_0_rgba(0,0,0,0.06)]";

function AppShell({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 18 }}
      transition={{ duration: 0.28 }}
      className={`${shell} ${dark ? "bg-black text-white" : ""}`}
    >
      {children}
    </motion.div>
  );
}

export type GalleryItem = {
  id: number;
  url: string;
  kind: "photo" | "video";
  createdAt: string;
};

export type CameraGrant = "session" | "once" | null;

export function CameraApp({
  showToast,
  gallery,
  setGallery,
  grant,
  setGrant,
  sessionStream,
  setSessionStream,
  onClose,
}: {
  showToast: (message: string) => void;
  gallery: GalleryItem[];
  setGallery: React.Dispatch<React.SetStateAction<GalleryItem[]>>;
  grant: CameraGrant;
  setGrant: (grant: CameraGrant) => void;
  sessionStream: MediaStream | null;
  setSessionStream: (stream: MediaStream | null) => void;
  onClose: () => void;
}) {
  const [mode, setMode] = useState("Photo");
  const [front, setFront] = useState(true);
  const [zoom, setZoom] = useState("1×");
  const [flash, setFlash] = useState(false);
  const [torch, setTorch] = useState(false);
  const [permission, setPermission] = useState<"asking" | "requesting" | "granted" | "denied" | "dismissed">(grant === "session" && sessionStream ? "granted" : "asking");
  const [stream, setStream] = useState<MediaStream | null>(grant === "session" ? sessionStream : null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [recording, setRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(grant === "session" ? sessionStream : null);
  const grantRef = useRef<CameraGrant>(grant);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const requestRef = useRef(0);

  const stopStream = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setStream(null);
  };

  const startCamera = async (useFront = front, withAudio = false, grantMode: CameraGrant = grantRef.current) => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setPermission("denied");
      showToast("Camera needs HTTPS or localhost in this browser");
      return;
    }
    const requestId = ++requestRef.current;
    setPermission("requesting");
    showToast("Opening browser camera permission");
    try {
      let nextStream: MediaStream;
      try {
        nextStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: useFront ? "user" : "environment" } },
          audio: withAudio,
        });
      } catch (error) {
        if ((error as DOMException)?.name === "NotAllowedError") throw error;
        nextStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: withAudio });
      }
      if (requestId !== requestRef.current) {
        nextStream.getTracks().forEach((track) => track.stop());
        return;
      }
      stopStream();
      streamRef.current = nextStream;
      setStream(nextStream);
      setPermission("granted");
      grantRef.current = grantMode;
      setGrant(grantMode);
      setSessionStream(grantMode === "session" ? nextStream : null);
    } catch {
      if (requestId !== requestRef.current) return;
      setPermission("denied");
      showToast("Camera permission was not granted");
    }
  };

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
      void videoRef.current.play().catch(() => undefined);
    }
  }, [stream, galleryOpen]);

  useEffect(() => {
    return () => {
      recorderRef.current?.stop();
      if (grantRef.current !== "session") {
        streamRef.current?.getTracks().forEach((track) => track.stop());
        setGrant(null);
        setSessionStream(null);
      }
    };
    // Session grants keep the stream alive in the parent until page refresh.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!recording) return;
    const timer = setInterval(() => setRecordSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [recording]);

  const addToGallery = (blob: Blob, kind: GalleryItem["kind"]) => {
    const item: GalleryItem = {
      id: Date.now(),
      url: URL.createObjectURL(blob),
      kind,
      createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setGallery((items) => [item, ...items]);
    return item;
  };

  const capturePhoto = async () => {
    if (!front) {
      setFlash(true);
      setTimeout(() => setFlash(false), 180);
      const canvas = document.createElement("canvas");
      canvas.width = 900;
      canvas.height = 1600;
      const context = canvas.getContext("2d");
      if (!context) return;
      const sky = context.createLinearGradient(0, 0, 0, 1600);
      sky.addColorStop(0, "#7dd3fc");
      sky.addColorStop(0.34, "#bae6fd");
      sky.addColorStop(0.58, "#fef3c7");
      sky.addColorStop(1, "#166534");
      context.fillStyle = sky;
      context.fillRect(0, 0, 900, 1600);
      context.fillStyle = "#fde68a";
      context.beginPath();
      context.arc(640, 260, 90, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "rgba(71,85,105,0.85)";
      context.beginPath();
      context.moveTo(0, 1600);
      context.lineTo(360, 760);
      context.lineTo(720, 1600);
      context.closePath();
      context.fill();
      context.fillStyle = "rgba(30,41,59,0.9)";
      context.beginPath();
      context.moveTo(300, 1600);
      context.lineTo(680, 820);
      context.lineTo(900, 1200);
      context.lineTo(900, 1600);
      context.closePath();
      context.fill();
      canvas.toBlob((blob) => {
        if (!blob) return;
        addToGallery(blob, "photo");
        showToast("Photo saved to temporary gallery");
      }, "image/jpeg", 0.92);
      return;
    }
    const video = videoRef.current;
    setFlash(true);
    setTimeout(() => setFlash(false), 180);
    if (!stream) {
      showToast("Allow camera access to take a real photo");
      return;
    }
    if (video && video.videoWidth === 0) {
      try { await video.play(); } catch {}
    }
    if (!video || video.videoWidth === 0) {
      const track = stream.getVideoTracks()[0];
      const ImageCaptureCtor = (window as unknown as { ImageCapture?: new (track: MediaStreamTrack) => { grabFrame: () => Promise<ImageBitmap> } }).ImageCapture;
      if (track && ImageCaptureCtor) {
        try {
          const bitmap = await new ImageCaptureCtor(track).grabFrame();
          const canvas = document.createElement("canvas");
          canvas.width = bitmap.width;
          canvas.height = bitmap.height;
          canvas.getContext("2d")?.drawImage(bitmap, 0, 0);
          canvas.toBlob((blob) => {
            if (!blob) return;
            addToGallery(blob, "photo");
            showToast("Photo saved to temporary gallery");
          }, "image/jpeg", 0.92);
          return;
        } catch {}
      }
      showToast("Camera preview is not ready yet, try again");
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 1600;
    const context = canvas.getContext("2d");
    if (!context) return;
    const zoomFactor = zoom === "0.5×" ? 1 : zoom === "2×" ? 2 : zoom === "5×" ? 5 : 1;
    const sourceAspect = video.videoWidth / video.videoHeight;
    const targetAspect = canvas.width / canvas.height;
    let sourceWidth = video.videoWidth / zoomFactor;
    let sourceHeight = video.videoHeight / zoomFactor;
    if (sourceAspect > targetAspect) sourceWidth = sourceHeight * targetAspect;
    else sourceHeight = sourceWidth / targetAspect;
    const sourceX = (video.videoWidth - sourceWidth) / 2;
    const sourceY = (video.videoHeight - sourceHeight) / 2;
    if (front) {
      context.translate(canvas.width, 0);
      context.scale(-1, 1);
    }
    context.drawImage(video, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) return;
      addToGallery(blob, "photo");
      showToast("Photo saved to temporary gallery");
    }, "image/jpeg", 0.92);
  };

  const toggleRecording = async () => {
    if (recording) {
      recorderRef.current?.stop();
      return;
    }
    let activeStream = stream;
    if (!activeStream) {
      showToast("Allow camera access to record video");
      return;
    }
    if (activeStream.getAudioTracks().length === 0) {
      try {
        const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        activeStream = new MediaStream([...activeStream.getVideoTracks(), ...audioStream.getAudioTracks()]);
        streamRef.current = activeStream;
        setStream(activeStream);
        if (grantRef.current === "session") setSessionStream(activeStream);
      } catch {
        showToast("Recording without microphone audio");
      }
    }
    chunksRef.current = [];
    const recorder = new MediaRecorder(activeStream);
    recorderRef.current = recorder;
    recorder.ondataavailable = (event) => {
      if (event.data.size) chunksRef.current.push(event.data);
    };
    recorder.onstop = () => {
      setRecording(false);
      setRecordSeconds(0);
      const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "video/webm" });
      if (blob.size) {
        addToGallery(blob, "video");
        showToast("Video saved to temporary gallery");
      }
    };
    recorder.start();
    setRecording(true);
  };

  const capture = () => {
    if (mode === "Video") void toggleRecording();
    else void capturePhoto();
  };

  const switchCamera = async () => {
    const nextFront = !front;
    setFront(nextFront);
    showToast(nextFront ? "Front webcam" : "Rear camera preview");
  };

  const toggleTorch = async () => {
    const track = stream?.getVideoTracks()[0];
    const capabilities = track?.getCapabilities?.() as MediaTrackCapabilities & { torch?: boolean };
    if (!track || !capabilities?.torch) {
      showToast("Torch is not available on this camera");
      return;
    }
    const next = !torch;
    try {
      await track.applyConstraints({ advanced: [{ torch: next } as MediaTrackConstraintSet] });
      setTorch(next);
    } catch {
      showToast("Torch could not be changed");
    }
  };

  const deleteItem = (item: GalleryItem) => {
    URL.revokeObjectURL(item.url);
    setGallery((items) => items.filter((entry) => entry.id !== item.id));
    setSelected(null);
    showToast("Deleted from temporary gallery");
  };

  if (galleryOpen) {
    return (
      <AppShell>
        <div className="flex h-full flex-col bg-[#f8f9fa]">
          <header className={appBar}>
            <button type="button" aria-label="Back to camera" onClick={() => { setGalleryOpen(false); setSelected(null); }} className="grid h-10 w-10 place-items-center rounded-full hover:bg-zinc-100 active:scale-95"><ArrowLeft className="h-5 w-5" /></button>
            <div className="flex-1">
              <h4 className="font-black">Gallery</h4>
              <p className="text-xs text-zinc-500">Temporary until this page is refreshed</p>
            </div>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-black text-blue-900">{gallery.length}</span>
          </header>
          {selected ? (
            <div className="flex flex-1 flex-col bg-black pb-12 text-white">
              {selected.kind === "photo" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={selected.url} alt="Captured photo" className="min-h-0 flex-1 object-contain" />
              ) : (
                <video src={selected.url} controls playsInline className="min-h-0 flex-1 object-contain" />
              )}
              <div className="flex items-center justify-between px-5 pt-4">
                <span className="text-sm font-bold text-white/70">{selected.kind === "photo" ? "Photo" : "Video"} · {selected.createdAt}</span>
                <span className="flex gap-2">
                  <a href={selected.url} download={`portfolio-camera-${selected.id}.${selected.kind === "photo" ? "jpg" : "webm"}`} aria-label="Download capture" className="grid h-11 w-11 place-items-center rounded-full bg-white/15 active:scale-95"><Download className="h-5 w-5" /></a>
                  <button type="button" aria-label="Delete capture" onClick={() => deleteItem(selected)} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 active:scale-95"><Trash2 className="h-5 w-5" /></button>
                </span>
              </div>
            </div>
          ) : gallery.length ? (
            <div className="prototype-scroll grid flex-1 grid-cols-3 content-start gap-1 overflow-y-auto p-1 pb-16">
              {gallery.map((item) => (
                <button key={item.id} type="button" onClick={() => setSelected(item)} className="relative aspect-[3/4] overflow-hidden bg-zinc-200 active:opacity-80" aria-label={`Open captured ${item.kind}`}>
                  {item.kind === "photo" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.url} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <>
                      <video src={item.url} muted playsInline className="h-full w-full object-cover" />
                      <span className="absolute inset-0 grid place-items-center text-white"><Play className="h-8 w-8 fill-white" /></span>
                    </>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <div className="grid flex-1 place-items-center px-8 pb-20 text-center">
              <div>
                <ImageIcon className="mx-auto h-14 w-14 text-zinc-300" />
                <p className="mt-4 font-black">No captures yet</p>
                <p className="mt-1 text-sm leading-6 text-zinc-500">Photos and videos you take here stay in this page until you refresh it.</p>
              </div>
            </div>
          )}
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell dark>
      <div className="relative h-full overflow-hidden bg-black">
        {stream && front ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-300"
            style={{ transform: `${front ? "scaleX(-1) " : ""}scale(${zoom === "2×" ? 2 : zoom === "5×" ? 5 : 1})` }}
          />
        ) : (
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#7dd3fc_0%,#bae6fd_34%,#fef3c7_58%,#166534_100%)]" aria-hidden="true">
            <div className="absolute left-[58%] top-[13%] h-20 w-20 rounded-full bg-amber-200 shadow-[0_0_70px_35px_rgba(254,240,138,0.55)]" />
            <div className="absolute -left-16 bottom-[24%] h-64 w-72 rotate-45 bg-slate-600/80 [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
            <div className="absolute -right-20 bottom-[22%] h-80 w-80 rotate-45 bg-slate-800/85 [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-[28%] bg-[linear-gradient(165deg,transparent_0_18%,#14532d_19%_100%)]" />
          </div>
        )}
        {flash ? <div className="pointer-events-none absolute inset-0 z-30 bg-white" aria-hidden="true" /> : null}
        {recording ? (
          <div className="absolute left-1/2 top-14 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 text-xs font-black backdrop-blur">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500" />
            {Math.floor(recordSeconds / 60).toString().padStart(2, "0")}:{(recordSeconds % 60).toString().padStart(2, "0")}
          </div>
        ) : null}

        <div className="relative z-20 flex items-center justify-between px-5 pt-12">
          <button type="button" aria-label="Toggle flash" aria-pressed={torch} onClick={() => void toggleTorch()} className={`grid h-11 w-11 place-items-center rounded-full backdrop-blur active:scale-95 ${torch ? "bg-amber-400 text-black" : "bg-black/35 text-white"}`}>
            <Zap className="h-5 w-5" />
          </button>
          <span className="rounded-full bg-black/35 px-3 py-1.5 text-xs font-black backdrop-blur">{front ? (stream ? "Front webcam" : "Camera preview") : "Rear camera"} · {zoom}</span>
          <button type="button" aria-label="Camera settings" onClick={() => showToast("Captures stay here until refresh")} className="grid h-11 w-11 place-items-center rounded-full bg-black/35 backdrop-blur active:scale-95">
            <EllipsisVertical className="h-5 w-5" />
          </button>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-5 pb-10 pt-16">
          <div className="mb-5 flex justify-center gap-2">
            {["0.5×", "1×", "2×", "5×"].map((item) => (
              <button key={item} type="button" aria-pressed={zoom === item} onClick={() => setZoom(item)} className={`grid h-10 w-10 place-items-center rounded-full text-xs font-black backdrop-blur active:scale-95 ${zoom === item ? "bg-white text-black" : "bg-black/45 text-white"}`}>{item}</button>
            ))}
          </div>
          <div className="mb-6 flex justify-center gap-6 text-sm font-black">
            {["Night", "Portrait", "Photo", "Video"].map((item) => (
              <button key={item} type="button" aria-pressed={mode === item} onClick={() => setMode(item)} className={mode === item ? "text-amber-300" : "text-white/75"}>{item}</button>
            ))}
          </div>
          <div className="flex items-center justify-between px-2">
            <button type="button" aria-label="Open gallery" onClick={() => setGalleryOpen(true)} className="relative grid h-14 w-14 place-items-center overflow-hidden rounded-2xl border-2 border-white/70 bg-zinc-800 active:scale-95">
              {gallery[0]?.kind === "photo" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={gallery[0].url} alt="" className="absolute inset-0 h-full w-full object-cover" />
              ) : <ImageIcon className="h-6 w-6" />}
              {gallery.length ? <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1 text-[10px] font-black">{gallery.length}</span> : null}
            </button>
            <button type="button" aria-label={mode === "Video" ? (recording ? "Stop recording" : "Record video") : "Take photo"} onClick={capture} className="relative z-30 grid h-20 w-20 place-items-center rounded-full border-4 border-white active:scale-95">
              <span className={`transition-all ${recording ? "h-9 w-9 rounded-xl bg-red-500" : `h-16 w-16 rounded-full ${mode === "Video" ? "bg-red-500" : "bg-white"}`}`} />
            </button>
            <button type="button" aria-label="Switch camera" onClick={() => void switchCamera()} className="grid h-14 w-14 place-items-center rounded-full bg-white/15 backdrop-blur active:scale-95">
              <SwitchCamera className="h-7 w-7" />
            </button>
          </div>
        </div>

        {permission === "asking" || permission === "requesting" || permission === "denied" ? (
          <div className="absolute inset-0 z-40 grid place-items-end bg-black/45 p-4 pb-14 backdrop-blur-[2px]">
            <section className="w-full rounded-[2rem] bg-white p-6 text-zinc-900 shadow-2xl" aria-label="Camera permission">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-blue-100 text-blue-700"><Camera className="h-7 w-7" /></span>
              <h4 className="mt-4 text-xl font-black">Allow Camera to take pictures and record video?</h4>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                Your browser will ask next. Captures are stored only in this page&apos;s temporary gallery and disappear when you refresh.
              </p>
              {permission === "denied" ? <p className="mt-3 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">Permission was denied or no camera was found. You can try again.</p> : null}
              <div className="mt-5 space-y-2">
                <button type="button" disabled={permission === "requesting"} onClick={() => void startCamera(front, false, "session")} className="min-h-12 w-full rounded-full bg-blue-600 font-black text-white disabled:opacity-60 active:scale-[0.98]">
                  {permission === "requesting" ? "Waiting for browser…" : "While using the app"}
                </button>
                <button type="button" disabled={permission === "requesting"} onClick={() => void startCamera(front, false, "once")} className="min-h-12 w-full rounded-full bg-blue-50 font-black text-blue-800 disabled:opacity-60 active:scale-[0.98]">Only this time</button>
                <button type="button" onClick={() => { requestRef.current += 1; setGrant(null); setSessionStream(null); showToast("Camera permission denied"); onClose(); }} className="min-h-12 w-full rounded-full font-black text-zinc-700 active:scale-[0.98]">Don&apos;t allow</button>
                {permission === "denied" ? <button type="button" onClick={() => { requestRef.current += 1; setPermission("dismissed"); }} className="min-h-12 w-full rounded-full font-black text-blue-700 active:scale-[0.98]">Use dummy preview</button> : null}
              </div>
            </section>
          </div>
        ) : null}
      </div>
    </AppShell>
  );
}

type Message = { from: "them" | "me"; text: string; time: string; media?: { url: string; kind: "image" | "video" | "audio"; name: string } };
type Conversation = { name: string; initials: string; color: string; unread?: number; messages: Message[] };

const initialConversations: Conversation[] = [
  {
    name: "Aarav Sharma",
    initials: "AS",
    color: "bg-blue-600",
    unread: 2,
    messages: [
      { from: "them", text: "Did you see the new GGStream build?", time: "16:42" },
      { from: "me", text: "Yes, testing it on my phone now.", time: "16:45" },
      { from: "them", text: "The chat overlay looks much cleaner.", time: "16:48" },
    ],
  },
  {
    name: "Priya Karki",
    initials: "PK",
    color: "bg-rose-600",
    messages: [
      { from: "them", text: "Can you share the portfolio link?", time: "15:20" },
      { from: "me", text: "Sending it after the final check.", time: "15:24" },
    ],
  },
  {
    name: "Design Team",
    initials: "DT",
    color: "bg-violet-600",
    unread: 1,
    messages: [{ from: "them", text: "The Android phone prototype is ready for review.", time: "14:05" }],
  },
  {
    name: "Mum",
    initials: "M",
    color: "bg-emerald-600",
    messages: [{ from: "them", text: "Call when you are free.", time: "Yesterday" }],
  },
];

export type DummyCall = { name: string; detail: string; initials: string; color: string };

export function MessagesApp({ initialContact, onCall, showToast }: { initialContact: string | null; onCall: (call: DummyCall) => void; showToast: (message: string) => void }) {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeName, setActiveName] = useState<string | null>(initialContact);
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const [newChat, setNewChat] = useState(false);
  const [toQuery, setToQuery] = useState("");
  const attachRef = useRef<HTMLInputElement | null>(null);
  const attachMedia = (files: FileList | null) => {
    const file = files?.[0];
    if (!file || !active) return;
    if (file.size > 20 * 1024 * 1024) { showToast("Media must be 20 MB or smaller"); return; }
    const kind = file.type.startsWith("image/") ? "image" as const : file.type.startsWith("video/") ? "video" as const : file.type.startsWith("audio/") ? "audio" as const : null;
    if (!kind) { showToast("Pick an image, video, or audio file"); return; }
    const media = { url: URL.createObjectURL(file), kind, name: file.name };
    setConversations((items) => items.map((item) => item.name === active.name ? { ...item, messages: [...item.messages, { from: "me", text: "", time: "now", media }] } : item));
    showToast("Media attached for this session only");
  };
  const active = conversations.find((item) => item.name === activeName) ?? null;
  const filtered = conversations.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));

  const send = () => {
    const text = draft.trim();
    if (!text || !active) return;
    setDraft("");
    setConversations((items) =>
      items.map((item) =>
        item.name === active.name
          ? { ...item, messages: [...item.messages, { from: "me", text, time: "now" }] }
          : item,
      ),
    );
    setTimeout(() => {
      setConversations((items) =>
        items.map((item) =>
          item.name === active.name
            ? { ...item, messages: [...item.messages, { from: "them", text: "Got it. This is a dummy reply.", time: "now" }] }
            : item,
        ),
      );
    }, 900);
  };

  if (newChat && !active) {
    const dummy = [
      { name: "Aarav Sharma", detail: "+977 123123123", color: "bg-red-500" },
      { name: "Anisha Gurung", detail: "+977 123123124", color: "bg-emerald-600" },
      { name: "Bibek Thapa", detail: "+977 123123125", color: "bg-violet-600" },
      { name: "Mum", detail: "+977 123123126", color: "bg-amber-600" },
      { name: "Priya Karki", detail: "+977 123123127", color: "bg-rose-600" },
      { name: "Sagar Rai", detail: "+977 123123128", color: "bg-cyan-700" },
    ].filter((item) => item.name.toLowerCase().includes(toQuery.toLowerCase()));
    let lastLetter = "";
    return (
      <AppShell dark>
        <div className="flex h-full flex-col bg-[#171a21] text-zinc-100">
          <header className="flex items-center gap-4 px-4 pb-3 pt-12">
            <button type="button" aria-label="Back to conversations" onClick={() => setNewChat(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10 active:scale-95"><ArrowLeft className="h-6 w-6" /></button>
            <h4 className="text-xl font-medium">New chat</h4>
          </header>
          <div className="px-4">
            <label className="flex min-h-14 items-center gap-3 rounded-full bg-[#262a33] px-5">
              <span className="font-medium text-zinc-300">To:</span>
              <input value={toQuery} onChange={(event) => setToQuery(event.target.value)} placeholder="Type name, phone number, or email" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-zinc-400" />
            </label>
            <button type="button" className="mt-4 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#3d4468] font-medium active:scale-[0.98]">
              <ContactRound className="h-6 w-6" /> Create group
            </button>
          </div>
          <div className="prototype-scroll mt-5 flex-1 overflow-y-auto px-4 pb-12">
            {dummy.map((item) => {
              const letter = item.name[0].toUpperCase();
              const showLetter = letter !== lastLetter;
              lastLetter = letter;
              return (
                <div key={item.name}>
                  {showLetter ? <p className="px-3 pb-2 pt-4 font-medium">{letter}</p> : null}
                  <button type="button" onClick={() => { setNewChat(false); setActiveName(item.name); }} className="mb-1 flex w-full items-center gap-4 rounded-3xl bg-[#262a33] px-4 py-3.5 text-left transition hover:bg-[#2e333f] active:scale-[0.99]">
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full text-xl font-medium text-zinc-900 ${item.color}`}>{letter}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{item.name}</span>
                      <span className="block truncate text-sm text-zinc-400">{item.detail}</span>
                    </span>
                  </button>
                </div>
              );
            })}
            {!dummy.length ? <p className="py-10 text-center text-sm text-zinc-400">No contacts found</p> : null}
          </div>
        </div>
      </AppShell>
    );
  }

  if (active) {
    return (
      <AppShell>
        <div className="flex h-full flex-col bg-[#f8f9fa]">
          <header className={appBar}>
            <button type="button" aria-label="Back to conversations" onClick={() => setActiveName(null)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-zinc-100 active:scale-95"><ArrowLeft className="h-5 w-5" /></button>
            <span className={`grid h-11 w-11 place-items-center rounded-full font-black text-white ${active.color}`}>{active.initials}</span>
            <div className="min-w-0 flex-1">
              <h4 className="truncate font-black">{active.name}</h4>
            </div>
            <button type="button" aria-label={`Call ${active.name}`} onClick={() => onCall({ name: active.name, detail: "Dummy call", initials: active.initials, color: active.color })} className="grid h-10 w-10 place-items-center rounded-full hover:bg-zinc-100 active:scale-95"><Phone className="h-5 w-5 text-blue-700" /></button>
            <button type="button" aria-label={`Video call ${active.name}`} onClick={() => onCall({ name: active.name, detail: "Dummy video call", initials: active.initials, color: active.color })} className="grid h-10 w-10 place-items-center rounded-full hover:bg-zinc-100 active:scale-95"><Video className="h-6 w-6 text-blue-700" /></button>
          </header>
          <div className="prototype-scroll flex-1 space-y-3 overflow-y-auto px-4 py-5">
            {active.messages.map((message, index) => (
              <div key={`${message.time}-${index}`} className={`flex ${message.from === "me" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[78%] rounded-[1.4rem] px-4 py-3 text-sm leading-5 ${message.from === "me" ? "rounded-br-md bg-blue-600 text-white" : "rounded-bl-md bg-[#e8eaed] text-zinc-900"}`}>
                  {message.media ? (message.media.kind === "image" ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={message.media.url} alt={message.media.name} className="mb-1 max-h-56 w-full rounded-2xl object-cover" /> : message.media.kind === "video" ? <video src={message.media.url} controls playsInline className="mb-1 max-h-56 w-full rounded-2xl bg-black" /> : <audio src={message.media.url} controls className="mb-1 w-52 max-w-full" />) : null}
                  {message.text ? <p>{message.text}</p> : null}
                  <p className={`mt-1 text-right text-[10px] ${message.from === "me" ? "text-blue-100" : "text-zinc-500"}`}>{message.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex w-full items-center gap-2 px-3 pb-10 pt-2">
            <input ref={attachRef} type="file" accept="image/*,video/*,audio/*" className="hidden" onChange={(event) => { attachMedia(event.target.files); event.target.value = ""; }} />
            <button type="button" aria-label="Attach media up to 20 MB" onClick={() => attachRef.current?.click()} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e8eaed] active:scale-95"><Plus className="h-5 w-5" /></button>
            <label className="flex min-h-12 min-w-0 flex-1 items-center rounded-full bg-[#e8eaed] px-4">
              <span className="sr-only">Message</span>
              <input value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") send(); }} placeholder="RCS messaging" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500" />
              <Mic className="h-5 w-5 text-zinc-600" />
            </label>
            <button type="button" aria-label="Send message" onClick={send} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue-600 text-white active:scale-95"><Send className="h-5 w-5" /></button>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="relative h-full">
        <header className="px-5 pb-3 pt-12">
          <h4 className="text-2xl font-black">Messages</h4>
          <label className="mt-4 flex min-h-12 items-center gap-3 rounded-full bg-[#e8eaed] px-4">
            <Search className="h-5 w-5 text-zinc-600" />
            <span className="sr-only">Search conversations</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search conversations" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500" />
          </label>
        </header>
        <div className="prototype-scroll h-[calc(100%-132px)] overflow-y-auto pb-28">
          {filtered.map((item) => {
            const last = item.messages[item.messages.length - 1];
            return (
              <button key={item.name} type="button" onClick={() => { setActiveName(item.name); setConversations((items) => items.map((entry) => entry.name === item.name ? { ...entry, unread: 0 } : entry)); }} className="flex w-full items-center gap-3 px-5 py-3.5 text-left transition hover:bg-zinc-100 active:bg-zinc-200">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-black text-white ${item.color}`}>{item.initials}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-3"><span className="truncate font-black">{item.name}</span><span className="text-xs text-zinc-500">{last.time}</span></span>
                  <span className="mt-0.5 flex items-center gap-2"><span className={`min-w-0 flex-1 truncate text-sm ${item.unread ? "font-bold text-zinc-900" : "text-zinc-500"}`}>{last.text}</span>{item.unread ? <span className="grid h-5 min-w-5 place-items-center rounded-full bg-blue-600 px-1 text-[10px] font-black text-white">{item.unread}</span> : null}</span>
                </span>
              </button>
            );
          })}
          {!filtered.length ? <p className="px-5 py-10 text-center text-sm text-zinc-500">No conversations found</p> : null}
        </div>
        <button type="button" onClick={() => setNewChat(true)} className="absolute bottom-12 right-5 flex min-h-14 items-center gap-2 rounded-2xl bg-blue-100 px-5 font-black text-blue-900 shadow-lg active:scale-95"><MessageCircle className="h-5 w-5" /> Start chat</button>
      </div>
    </AppShell>
  );
}

const contacts = [
  { name: "Aarav Sharma", detail: "Mobile · +977 123123123", initials: "AS", color: "bg-blue-600", favourite: true },
  { name: "Priya Karki", detail: "Mobile · +977 123123127", initials: "PK", color: "bg-rose-600", favourite: true },
  { name: "Bibek Thapa", detail: "Work · +977 123123125", initials: "BT", color: "bg-amber-600" },
  { name: "Design Team", detail: "Group contact", initials: "DT", color: "bg-violet-600" },
  { name: "Mum", detail: "Mobile · +977 123123126", initials: "M", color: "bg-emerald-600", favourite: true },
  { name: "Sagar Rai", detail: "Mobile · +977 123123128", initials: "SR", color: "bg-cyan-700" },
  { name: "Tek Narayan Chaudhary", detail: "Contact in CV", initials: "TC", color: "bg-zinc-800", favourite: true },
];

export function ContactsApp({ onMessage, onCall, showToast }: { onMessage: (name: string) => void; onCall: (call: DummyCall) => void; showToast: (message: string) => void }) {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState(contacts);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const selected = items.find((item) => item.name === selectedName) ?? null;
  const setSelected = (item: (typeof contacts)[number] | null) => setSelectedName(item?.name ?? null);
  const filtered = items.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));
  const toggleFavourite = (name: string) => setItems((list) => list.map((item) => item.name === name ? { ...item, favourite: !item.favourite } : item));

  if (selected) {
    return (
      <AppShell>
        <div className="h-full bg-white">
          <header className={appBar}>
            <button type="button" aria-label="Back to contacts" onClick={() => setSelected(null)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-zinc-100 active:scale-95"><ArrowLeft className="h-5 w-5" /></button>
            <span className="flex-1 font-black">Contact</span>
            <button type="button" aria-label={selected.favourite ? "Remove from favourites" : "Add to favourites"} aria-pressed={Boolean(selected.favourite)} onClick={() => toggleFavourite(selected.name)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-zinc-100 active:scale-95"><Star className={`h-5 w-5 ${selected.favourite ? "fill-amber-400 text-amber-400" : "text-zinc-500"}`} /></button>
            <EllipsisVertical className="h-5 w-5 text-zinc-600" />
          </header>
          <div className="px-6 pt-8 text-center">
            <span className={`mx-auto grid h-28 w-28 place-items-center rounded-full text-4xl font-black text-white ${selected.color}`}>{selected.initials}</span>
            <h4 className="mt-5 text-2xl font-black">{selected.name}</h4>
            <p className="mt-1 text-sm text-zinc-500">{selected.detail}</p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              <button type="button" onClick={() => onCall({ name: selected.name, detail: selected.detail, initials: selected.initials, color: selected.color })} className="rounded-3xl bg-blue-50 py-4 font-black text-blue-800 active:scale-95"><Phone className="mx-auto mb-2 h-6 w-6" />Call</button>
              <button type="button" onClick={() => onMessage(selected.name)} className="rounded-3xl bg-blue-50 py-4 font-black text-blue-800 active:scale-95"><MessageCircle className="mx-auto mb-2 h-6 w-6" />Message</button>
              <button type="button" onClick={() => onCall({ name: selected.name, detail: "Dummy video call", initials: selected.initials, color: selected.color })} className="rounded-3xl bg-blue-50 py-4 font-black text-blue-800 active:scale-95"><Video className="mx-auto mb-2 h-6 w-6" />Video</button>
            </div>
            <div className="mt-8 rounded-3xl bg-[#f8f9fa] p-5 text-left">
              <p className="text-xs font-black uppercase tracking-wider text-zinc-500">Contact info</p>
              <p className="mt-3 flex items-center gap-3 font-bold"><Phone className="h-5 w-5 text-zinc-500" />{selected.detail}</p>
              <p className="mt-3 flex items-center gap-3 font-bold"><ContactRound className="h-5 w-5 text-zinc-500" />Dummy contact</p>
            </div>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="relative h-full bg-white">
        <header className="px-5 pb-3 pt-12">
          <h4 className="text-2xl font-black">Contacts</h4>
          <label className="mt-4 flex min-h-12 items-center gap-3 rounded-full bg-[#e8eaed] px-4">
            <Search className="h-5 w-5 text-zinc-600" />
            <span className="sr-only">Search contacts</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search contacts" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500" />
          </label>
        </header>
        <div className="prototype-scroll h-[calc(100%-132px)] overflow-y-auto pb-28">
          <p className="px-5 pb-1 pt-3 text-xs font-black uppercase tracking-wider text-zinc-500">Favourites</p>
          {filtered.filter((item) => item.favourite).map((item) => (
            <button key={item.name} type="button" onClick={() => setSelected(item)} className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-zinc-100 active:bg-zinc-200">
              <span className={`grid h-11 w-11 place-items-center rounded-full font-black text-white ${item.color}`}>{item.initials}</span>
              <span className="min-w-0 flex-1"><span className="block truncate font-black">{item.name}</span><span className="block truncate text-sm text-zinc-500">{item.detail}</span></span>
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            </button>
          ))}
          <p className="px-5 pb-1 pt-5 text-xs font-black uppercase tracking-wider text-zinc-500">All contacts</p>
          {filtered.map((item) => (
            <button key={item.name} type="button" onClick={() => setSelected(item)} className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-zinc-100 active:bg-zinc-200">
              <span className={`grid h-11 w-11 place-items-center rounded-full font-black text-white ${item.color}`}>{item.initials}</span>
              <span className="min-w-0 flex-1"><span className="block truncate font-black">{item.name}</span><span className="block truncate text-sm text-zinc-500">{item.detail}</span></span>
              <ChevronRight className="h-5 w-5 text-zinc-400" />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => showToast("Adding contacts is simulated")} className="absolute bottom-12 right-5 flex min-h-14 items-center gap-2 rounded-2xl bg-blue-100 px-5 font-black text-blue-900 shadow-lg active:scale-95"><Plus className="h-5 w-5" /> Create</button>
      </div>
    </AppShell>
  );
}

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
      const response = await fetch(`https://api.microlink.io?url=${encodeURIComponent(url)}`);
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
              {meta.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={meta.image} alt="" className="mt-4 h-36 w-full rounded-3xl object-cover" loading="lazy" />
              ) : null}
              <p className="mt-3 text-xs leading-5 text-zinc-500">{host} does not allow embedding inside another page, so here is its overview instead.</p>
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

const suggestedCallers = [
  { name: "Aarav Sharma", detail: "Mobile · 123123123", initials: "A", color: "bg-emerald-800", calls: "12 calls" },
  { name: "Priya Karki", detail: "Mobile · 123123127", initials: "P", color: "bg-teal-800", calls: "9 calls" },
  { name: "Mum", detail: "Mobile · 123123126", initials: "M", color: "bg-violet-800", calls: "8 calls" },
  { name: "Bibek Thapa", detail: "Work · 123123125", initials: "B", color: "bg-amber-800", calls: "6 calls" },
  { name: "Sagar Rai", detail: "Mobile · 123123128", initials: "S", color: "bg-blue-800", calls: "5 calls" },
  { name: "Design Team", detail: "Group · 123123129", initials: "D", color: "bg-rose-800", calls: "4 calls" },
];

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
    const match = suggestedCallers.find((item) => item.detail.includes(number.slice(-3)));
    startCall(match ?? { name: number, detail: "Dummy call", initials: "#", color: "bg-zinc-700" });
  };

  const press = (value: string) => setNumber((current) => `${current}${value}`.slice(0, 18));

  if (call) {
    return (
      <AppShell dark>
        <div className="flex h-full flex-col bg-[radial-gradient(circle_at_50%_18%,#334155_0,transparent_36%),linear-gradient(180deg,#111827,#030712)] px-6 pb-14 pt-16 text-center">
          <span className={`mx-auto grid h-28 w-28 place-items-center rounded-full text-5xl font-black text-white shadow-2xl ${call.color}`}>{call.initials}</span>
          <h4 className="mt-6 text-3xl font-black">{call.name}</h4>
          <p className="mt-2 text-sm font-bold text-white/60">{call.detail}</p>
          <p className="mt-4 font-mono text-lg text-emerald-300">
            {Math.floor(callSeconds / 60).toString().padStart(2, "0")}:{(callSeconds % 60).toString().padStart(2, "0")}
          </p>
          <p className="mt-1 text-xs font-black uppercase tracking-[0.18em] text-white/45">Dummy call</p>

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

export const androidApps: { id: AndroidAppId; label: string; icon: typeof Camera; className: string }[] = [
  { id: "phone", label: "Phone", icon: Phone, className: "bg-emerald-500 text-white" },
  { id: "camera", label: "Camera", icon: Camera, className: "bg-zinc-800 text-white" },
  { id: "messages", label: "Messages", icon: MessageCircle, className: "bg-blue-600 text-white" },
  { id: "contacts", label: "Contacts", icon: ContactRound, className: "bg-sky-500 text-white" },
  { id: "chrome", label: "Browser", icon: Globe, className: "bg-white text-blue-600" },
];
