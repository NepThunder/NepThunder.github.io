"use client";

import { ArrowLeft, Camera, Download, Delete, EllipsisVertical, Image as ImageIcon, SwitchCamera, Trash2, Play, Video, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppShell, appBar } from "./shared";
import type { GalleryItem, CameraGrant } from "./shared";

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

