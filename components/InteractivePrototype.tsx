"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import {
  BatteryFull,
  Bell,
  Bluetooth,
  ChartColumn,
  ChevronDown,
  CloudSun,
  Flashlight,
  CalendarDays,
  Check,
  CircleUserRound,
  Clock3,
  FilePenLine,
  ImagePlus,
  Menu,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Pause,
  Play,
  Plus,
  Radio,
  Plane,
  RotateCcw,
  Search,
  Send,
  Signal,
  Sparkles,
  Trash2,
  Video,
  Wifi,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { androidApps, CameraApp, ChromeApp, ContactsApp, MessagesApp, PhoneApp, type AndroidAppId, type CameraGrant, type DummyCall, type GalleryItem } from "./AndroidApps";

export type PrototypeApp = "ggstream" | "post-scheduler";
type PhoneApp = PrototypeApp | AndroidAppId;
export type PrototypeScreen =
  | "gg-ready"
  | "gg-live"
  | "gg-recording"
  | "gg-settings"
  | "post-create"
  | "post-publish"
  | "post-connect"
  | "post-insights";

type QueueItem = {
  id: number;
  time: string;
  title: string;
  type: string;
  status: "Queued" | "Published" | "Draft";
  photos?: number;
  day?: number;
  media?: { url: string; type: "image" | "video"; name: string }[];
};

const pages = [
  { name: "Travel Notes", initials: "TN", color: "bg-blue-600" },
  { name: "Food Stories", initials: "FS", color: "bg-orange-600" },
  { name: "Daily Quotes", initials: "DQ", color: "bg-violet-600" },
  { name: "Style Corner", initials: "SC", color: "bg-emerald-600" },
];

const screenshots: Record<PrototypeApp, { label: string; src: string; screen: PrototypeScreen }[]> = {
  ggstream: [
    { label: "Ready", src: "/projects/ggstream-ready.webp", screen: "gg-ready" },
    { label: "Live", src: "/projects/ggstream-live.webp", screen: "gg-live" },
    { label: "Recording", src: "/projects/ggstream-recording.webp", screen: "gg-recording" },
    { label: "Settings", src: "/projects/ggstream-settings.webp", screen: "gg-settings" },
  ],
  "post-scheduler": [
    { label: "Create", src: "/projects/post-scheduler-create.webp", screen: "post-create" },
    { label: "Publish", src: "/projects/post-scheduler-publish.webp", screen: "post-publish" },
    { label: "Pages", src: "/projects/post-scheduler-connect.webp", screen: "post-connect" },
    { label: "Insights", src: "/projects/post-scheduler-insights.webp", screen: "post-insights" },
  ],
};

function Segmented<T extends string>({
  options,
  value,
  onChange,
  accent = "bg-[var(--gg-accent)] text-[var(--gg-on-accent)] active:bg-[var(--gg-accent-dark)]",
  base = "bg-white/[0.07] text-zinc-400",
  small = false,
}: {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  accent?: string;
  base?: string;
  small?: boolean;
}) {
  return (
    <div className={`grid gap-1 rounded-2xl p-1 ${base}`} style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))` }}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-label={option}
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={`${small ? "min-h-9 px-1 text-[11px]" : "min-h-11 px-2 text-xs"} rounded-xl font-black transition active:scale-[0.97] ${
            value === option ? accent : "hover:text-[var(--gg-text,#ffffff)]"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="mb-1.5 text-[11px] font-black uppercase tracking-[0.14em] opacity-55">{children}</p>;
}

function formatClock(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

const ggFamilies = [
  { name: "Ember", Dark: { bg: "#1C1917", card: "#292524", field: "#44403C", text: "#FAFAF9", muted: "#A8A29E", accent: "#F59E0B", accentText: "#FBBF24", accentDark: "#B45309", onAccent: "#000000" }, Light: { bg: "#FAF7F2", card: "#FFFFFF", field: "#F0E9DE", text: "#292524", muted: "#78716C", accent: "#D97706", accentText: "#B45309", accentDark: "#92400E", onAccent: "#000000" } },
  { name: "Mint Grove", Dark: { bg: "#14201B", card: "#1E2E26", field: "#2A3F34", text: "#E6F2E4", muted: "#9DB8A6", accent: "#7CA982", accentText: "#A7CDB0", accentDark: "#4C7A57", onAccent: "#000000" }, Light: { bg: "#F1F7ED", card: "#FFFFFF", field: "#E0EEC6", text: "#243E36", muted: "#5F7268", accent: "#243E36", accentText: "#7CA982", accentDark: "#1A2E26", onAccent: "#FFFFFF" } },
  { name: "Forest", Dark: { bg: "#34252F", card: "#3B5249", field: "#46584E", text: "#BEC5AD", muted: "#A4B494", accent: "#519872", accentText: "#A4B494", accentDark: "#2F4A3A", onAccent: "#000000" }, Light: { bg: "#F2F0E6", card: "#FFFFFF", field: "#E3E6D3", text: "#34252F", muted: "#6B7A63", accent: "#3E7C59", accentText: "#3E7C59", accentDark: "#2F4A3A", onAccent: "#FFFFFF" } },
  { name: "Ocean", Dark: { bg: "#0F172A", card: "#1E293B", field: "#334155", text: "#F1F5F9", muted: "#94A3B8", accent: "#0EA5E9", accentText: "#38BDF8", accentDark: "#0369A1", onAccent: "#000000" }, Light: { bg: "#F0F6FC", card: "#FFFFFF", field: "#DCEBF7", text: "#0F172A", muted: "#5B7186", accent: "#0284C7", accentText: "#0284C7", accentDark: "#0369A1", onAccent: "#000000" } },
  { name: "Blush", Dark: { bg: "#241418", card: "#33202A", field: "#452C38", text: "#FFF1F2", muted: "#C4A3AE", accent: "#F43F5E", accentText: "#FB7185", accentDark: "#9F1239", onAccent: "#000000" }, Light: { bg: "#FFF1F2", card: "#FFFFFF", field: "#FFE4E6", text: "#292524", muted: "#78716C", accent: "#E11D48", accentText: "#E11D48", accentDark: "#9F1239", onAccent: "#FFFFFF" } },
] as const;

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
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [openApp, setOpenApp] = useState<PhoneApp | null>(null);
  const [messageTarget, setMessageTarget] = useState<string | null>(null);
  const [callTarget, setCallTarget] = useState<DummyCall | null>(null);
  const startDummyCall = (call: DummyCall) => { setCallTarget(call); openFromHome("phone"); };
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [cameraGrant, setCameraGrant] = useState<CameraGrant>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [shadeOpen, setShadeOpen] = useState(false);
  const [shadeProgress, setShadeProgress] = useState(0);
  const [shadeDragging, setShadeDragging] = useState(false);
  const shadeDrag = useRef<{ pointerId: number; startY: number; startProgress: number; moved: number } | null>(null);
  const suppressShadeClick = useRef(false);
  const [notificationsCleared, setNotificationsCleared] = useState(false);
  const [iconCells, setIconCells] = useState<Record<PhoneApp, { col: number; row: number }>>({
    ggstream: { col: 0, row: 0 },
    "post-scheduler": { col: 1, row: 0 },
    phone: { col: 0, row: 1 },
    camera: { col: 1, row: 1 },
    messages: { col: 2, row: 1 },
    contacts: { col: 3, row: 1 },
    chrome: { col: 0, row: 2 },
  });
  const [dockOrder, setDockOrder] = useState<(PhoneApp | null)[]>(["phone", "camera", "messages", "contacts", "chrome"]);
  const [iconDrag, setIconDrag] = useState<{ id: PhoneApp; x: number; y: number } | null>(null);
  const iconDragRef = useRef<{ id: PhoneApp; startX: number; startY: number; moved: number; x: number; y: number } | null>(null);
  const dockRef = useRef<HTMLDivElement | null>(null);
  const suppressIconClick = useRef(false);
  const gestureStart = useRef<{ x: number; y: number } | null>(null);
  const [backSwipe, setBackSwipe] = useState(0);
  const [androidReset, setAndroidReset] = useState(0);
  const androidBackUsed = useRef(false);
  const postTabHistory = useRef<string[]>([]);
  const lastPostTab = useRef("Create");
  const homeGridRef = useRef<HTMLDivElement | null>(null);

  const startIconDrag = (id: PhoneApp, event: React.PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    iconDragRef.current = { id, startX: event.clientX, startY: event.clientY, moved: 0, x: 0, y: 0 };
  };
  const moveIconDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = iconDragRef.current;
    if (!drag) return;
    const x = event.clientX - drag.startX;
    const y = event.clientY - drag.startY;
    drag.x = x;
    drag.y = y;
    drag.moved = Math.max(drag.moved, Math.hypot(x, y));
    if (drag.moved > 6) setIconDrag({ id: drag.id, x, y });
  };
  const endIconDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = iconDragRef.current;
    iconDragRef.current = null;
    if (!drag) return;
    if (drag.moved <= 6) {
      setIconDrag(null);
      return;
    }
    suppressIconClick.current = true;
    setTimeout(() => { suppressIconClick.current = false; }, 0);
    const gridRect = homeGridRef.current?.getBoundingClientRect();
    const dockRect = dockRef.current?.getBoundingClientRect();
    const pointerX = event.clientX;
    const pointerY = event.clientY;
    const fromDockIndex = dockOrder.indexOf(drag.id);
    if (dockRect && pointerY >= dockRect.top - 12 && pointerY <= dockRect.bottom + 12) {
      const dockIndex = Math.min(4, Math.max(0, Math.floor(((pointerX - dockRect.left) / dockRect.width) * 5)));
      const occupant = dockOrder[dockIndex];
      if (!occupant && fromDockIndex < 0) {
        setDockOrder((order) => order.map((id, index) => index === dockIndex ? drag.id : id));
      } else if (!occupant && fromDockIndex >= 0) {
        setDockOrder((order) => order.map((id, index) => index === dockIndex ? drag.id : index === fromDockIndex ? null : id));
      } else if (occupant && occupant !== drag.id) {
        if (fromDockIndex >= 0) {
          setDockOrder((order) => order.map((id, index) => index === dockIndex ? drag.id : index === fromDockIndex ? occupant : id));
        } else {
          setIconCells((cells) => ({ ...cells, [occupant]: cells[drag.id] }));
          setDockOrder((order) => order.map((id, index) => index === dockIndex ? drag.id : id));
        }
      }
    } else if (gridRect) {
      const col = Math.min(3, Math.max(0, Math.floor(((pointerX - gridRect.left) / gridRect.width) * 4)));
      const row = Math.min(3, Math.max(0, Math.floor((pointerY - gridRect.top) / 104)));
      const occupant = (Object.keys(iconCells) as PhoneApp[]).find((id) => id !== drag.id && !dockOrder.includes(id) && iconCells[id].col === col && iconCells[id].row === row);
      if (fromDockIndex >= 0) {
        if (occupant) {
          setDockOrder((order) => order.map((id, index) => index === fromDockIndex ? occupant : id));
          setIconCells((cells) => ({ ...cells, [drag.id]: { col, row } }));
        } else {
          setDockOrder((order) => order.map((id, index) => index === fromDockIndex ? null : id));
          setIconCells((cells) => ({ ...cells, [drag.id]: { col, row } }));
        }
      } else if (occupant) {
        setIconCells((cells) => ({ ...cells, [drag.id]: { col, row }, [occupant]: cells[drag.id] }));
      } else {
        setIconCells((cells) => ({ ...cells, [drag.id]: { col, row } }));
      }
    }
    setIconDrag(null);
  };
  const iconStyle = (id: PhoneApp): React.CSSProperties => {
    const cell = iconCells[id];
    const dragging = iconDrag?.id === id;
    return {
      left: `calc(${cell.col * 25}% + ${dragging ? iconDrag.x : 0}px)`,
      top: cell.row * 104 + (dragging ? iconDrag.y : 0),
      zIndex: dragging ? 20 : 1,
      transition: dragging ? "none" : "left 0.25s ease, top 0.25s ease",
    };
  };
  const [quickSettings, setQuickSettings] = useState({ wifi: true, bluetooth: false, flashlight: false, airplane: false });
  const [clock, setClock] = useState("16:57");
  const [dateLabel, setDateLabel] = useState("Saturday, 19 December");
  const [place, setPlace] = useState<{ city: string; temperature: number | null; timezone: string | null }>({
    city: "Kathmandu",
    temperature: 18,
    timezone: null,
  });

  const [ggMode, setGgMode] = useState<"Live stream" | "Recording">("Live stream");
  const [ggLive, setGgLive] = useState(false);
  const [ggRecording, setGgRecording] = useState(false);
  const [ggSettings, setGgSettings] = useState(false);
  const [ggTheme, setGgTheme] = useState<"Dark" | "Light">("Dark");
  const [ggFamily, setGgFamily] = useState(0);
  const [quality, setQuality] = useState<"720p60" | "1080p30">("1080p30");
  const [orientation, setOrientation] = useState<"Horizontal" | "Vertical">("Horizontal");
  const [source, setSource] = useState<"Game (screen)" | "Camera">("Game (screen)");
  const [sound, setSound] = useState<"Internal + Mic" | "Internal only" | "Mic only">("Internal only");
  const [bitrate, setBitrate] = useState(12000);
  const [liveSeconds, setLiveSeconds] = useState(0);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [resolution, setResolution] = useState<"720p" | "1080p" | "1440p" | "Native">("1440p");
  const [recordOrientation, setRecordOrientation] = useState<"Auto" | "Portrait" | "Landscape">("Auto");
  const [fps, setFps] = useState<"60 fps" | "30 fps">("60 fps");
  const [recordBitrate, setRecordBitrate] = useState(16);
  const [chatOpacity, setChatOpacity] = useState(100);
  const [diagnostics, setDiagnostics] = useState<"On" | "Off">("On");
  const [connectMethod, setConnectMethod] = useState<"youtube" | "rtmp">("youtube");
  const [selectedStream, setSelectedStream] = useState<string | null>(null);
  const [livestreamScreen, setLivestreamScreen] = useState<"scheduled" | "create" | "change" | null>(null);
  const [liveChat, setLiveChat] = useState<"On" | "Off">("Off");
  const [chatExpanded, setChatExpanded] = useState(false);
  const [chatVisible, setChatVisible] = useState(true);
  const [chatPos, setChatPos] = useState({ x: 0, y: 0 });
  const chatDrag = useRef<{ startX: number; startY: number; baseX: number; baseY: number; moved: boolean } | null>(null);
  const [codec, setCodec] = useState<"H.264" | "H.265">("H.265");
  const [recordSound, setRecordSound] = useState<"Internal + Mic" | "Internal only" | "Mic only">("Internal only");
  const [streamTitle, setStreamTitle] = useState("");
  const [privacy, setPrivacy] = useState<"Public" | "Unlisted" | "Private">("Public");

  const [postTab, setPostTab] = useState<"Create" | "Publish" | "Drafts" | "Insights" | "Connect">("Create");
  const [selectedPage, setSelectedPage] = useState(0);
  const [postType, setPostType] = useState<"Post" | "Reel" | "Story">("Post");
  const [caption, setCaption] = useState("");
  const [mediaAttached, setMediaAttached] = useState(false);
  const [aiLabel, setAiLabel] = useState(false);
  const [schedule, setSchedule] = useState("17:00, 19 Dec");
  const [queuePaused, setQueuePaused] = useState(false);
  const [queue, setQueue] = useState<QueueItem[]>([
    { id: 1, time: "18:45", title: "Golden hour in the old town, warm tones and quiet streets make the whole walk feel slower", type: "Post", status: "Queued", photos: 4, day: 19 },
  ]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [menuId, setMenuId] = useState<number | null>(null);
  const [mediaCount, setMediaCount] = useState(0);
  const [thumbnailAttached, setThumbnailAttached] = useState(false);
  const [pickedMedia, setPickedMedia] = useState<{ url: string; type: "image" | "video"; name: string }[]>([]);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const mediaInputRef = useRef<HTMLInputElement | null>(null);
  const thumbnailInputRef = useRef<HTMLInputElement | null>(null);
  const handlePickedFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const all = Array.from(files);
    let chosen = all;
    if (postType === "Reel") chosen = all.filter((file) => file.type.startsWith("video/")).slice(0, 1);
    else if (postType === "Story") chosen = all.slice(0, 1);
    else if (all.some((file) => file.type.startsWith("video/"))) chosen = all.filter((file) => file.type.startsWith("video/")).slice(0, 1);
    else chosen = all.filter((file) => file.type.startsWith("image/"));
    if (chosen.length === 0) { showToast(postType === "Reel" ? "Pick a video file" : "Pick a photo or video"); return; }
    pickedMedia.forEach((item) => URL.revokeObjectURL(item.url));
    const items = chosen.map((file) => ({ url: URL.createObjectURL(file), type: file.type.startsWith("video/") ? "video" as const : "image" as const, name: file.name }));
    setPickedMedia(items);
    setMediaAttached(true);
    setMediaCount(items.length);
    showToast(items.length === 1 ? "Media attached" : `${items.length} photos attached`);
  };
  const [datePicker, setDatePicker] = useState<{ mode: "filter" | "range" | "schedule"; day: number; endDay?: number; step?: "date" | "time"; hour?: number; minute?: number; targetId?: number; timeField?: "hour" | "minute"; month?: number; year?: number; monthMenu?: boolean } | null>(null);
  const [publishFilter, setPublishFilter] = useState("All");
  const [filterDays, setFilterDays] = useState<{ from: number; to: number } | null>(null);
  const [filterMode, setFilterMode] = useState<"all" | "filter" | "range">("all");
  const [drafts, setDrafts] = useState<QueueItem[]>([]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3.5, 3.5]), { stiffness: 140, damping: 18 });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2.5, -2.5]), { stiffness: 140, damping: 18 });

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  };

  const setShade = (open: boolean) => {
    setShadeOpen(open);
    setShadeProgress(open ? 1 : 0);
  };

  const startShadeDrag = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    shadeDrag.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startProgress: shadeProgress,
      moved: 0,
    };
    setShadeDragging(true);
  };

  const moveShadeDrag = (event: React.PointerEvent<HTMLElement>) => {
    const drag = shadeDrag.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const delta = event.clientY - drag.startY;
    drag.moved = Math.max(drag.moved, Math.abs(delta));
    const progress = Math.min(1, Math.max(0, drag.startProgress + delta / 520));
    setShadeProgress(progress);
    setShadeOpen(progress > 0.98);
  };

  const endShadeDrag = (event: React.PointerEvent<HTMLElement>) => {
    const drag = shadeDrag.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    suppressShadeClick.current = drag.moved > 6;
    shadeDrag.current = null;
    setShadeDragging(false);
    setShade(shadeProgress > 0.32);
    setTimeout(() => {
      suppressShadeClick.current = false;
    }, 0);
  };

  useEffect(() => {
    if (!ggLive && !ggRecording) return;
    const timer = setInterval(() => {
      if (ggLive) setLiveSeconds((value) => value + 1);
      if (ggRecording) setRecordSeconds((value) => value + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [ggLive, ggRecording]);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const options = place.timezone ? { timeZone: place.timezone } : {};
      setClock(now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: true, ...options }));
      setDateLabel(now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", ...options }));
    };
    const frame = requestAnimationFrame(updateClock);
    const timer = setInterval(updateClock, 30000);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
    };
  }, [place.timezone]);

  useEffect(() => {
    let cancelled = false;
    const loadPlace = async () => {
      try {
        const locationResponse = await fetch("https://ipwho.is/");
        const location = await locationResponse.json();
        if (!location?.success || typeof location.latitude !== "number") return;
        const weatherResponse = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code`,
        );
        const weather = await weatherResponse.json();
        if (cancelled) return;
        setPlace({
          city: location.city || location.region || location.country || "Kathmandu",
          temperature: typeof weather?.current?.temperature_2m === "number" ? Math.round(weather.current.temperature_2m) : null,
          timezone: location.timezone?.id || null,
        });
      } catch {}
    };
    const consented = () => {
      try {
        return localStorage.getItem("portfolio-consent") === "accepted";
      } catch {
        return false;
      }
    };
    if (consented()) void loadPlace();
    const onConsent = (event: Event) => {
      if ((event as CustomEvent).detail === "accepted") void loadPlace();
    };
    window.addEventListener("portfolio-consent", onConsent);
    return () => {
      cancelled = true;
      window.removeEventListener("portfolio-consent", onConsent);
    };
  }, []);

  useEffect(() => {
    if (!requestedScreen) return;
    const frame = requestAnimationFrame(() => {
    const { screen } = requestedScreen;
    setOpenApp(screen.startsWith("gg-") ? "ggstream" : "post-scheduler");
    setShade(false);
    if (screen === "gg-ready") {
      setGgMode("Live stream");
      setGgLive(false);
      setGgSettings(false);
    }
    if (screen === "gg-live") {
      setGgMode("Live stream");
      setGgLive(true);
      setGgSettings(false);
      setLiveSeconds((value) => Math.max(value, 8));
    }
    if (screen === "gg-recording") {
      setGgMode("Recording");
      setGgLive(false);
      setGgSettings(false);
    }
    if (screen === "gg-settings") {
      setGgSettings(true);
    }
    if (screen === "post-create") setPostTab("Create");
    if (screen === "post-publish") setPostTab("Publish");
    if (screen === "post-connect") setPostTab("Connect");
    if (screen === "post-insights") setPostTab("Insights");
    });
    return () => cancelAnimationFrame(frame);
  }, [requestedScreen]);

  const liveStats = useMemo(() => {
    const frameRate = quality === "720p60" ? 60 : 30;
    const sentMb = (bitrate * liveSeconds) / 8000;
    return {
      sent: sentMb < 1 ? `${Math.max(213.3, sentMb * 1024).toFixed(1)} KB` : `${sentMb.toFixed(1)} MB`,
      videoFrames: Math.max(61, liveSeconds * frameRate),
      audioFrames: Math.max(82, liveSeconds * 43),
    };
  }, [bitrate, liveSeconds, quality]);

  const switchGgMode = (mode: "Live stream" | "Recording") => {
    if (ggLive && mode === "Recording") {
      showToast("Stop the prototype stream first");
      return;
    }
    if (ggRecording && mode === "Live stream") {
      showToast("Stop the prototype recording first");
      return;
    }
    setGgMode(mode);
  };

  useEffect(() => {
    if (lastPostTab.current !== postTab) {
      postTabHistory.current.push(lastPostTab.current);
      lastPostTab.current = postTab;
    }
  }, [postTab]);

  const handleBack = () => {
    if (datePicker) { setDatePicker(null); return; }
    if (menuId !== null) { setMenuId(null); return; }
    if (shadeOpen) { setShade(false); return; }
    if (openApp === "post-scheduler") {
      if (editingId !== null) { cancelEdit(); return; }
      const previous = postTabHistory.current.pop();
      if (previous && previous !== postTab) {
        lastPostTab.current = previous;
        setPostTab(previous as typeof postTab);
        return;
      }
      setOpenApp(null);
      return;
    }
    if (openApp === "ggstream") {
      if (ggSettings) { setGgSettings(false); return; }
      setOpenApp(null);
      return;
    }
    if (openApp) {
      if (!androidBackUsed.current) {
        androidBackUsed.current = true;
        setAndroidReset((value) => value + 1);
        return;
      }
      setOpenApp(null);
    }
  };

  const openFromHome = (nextApp: PhoneApp) => {
    androidBackUsed.current = false;
    setOpenApp(nextApp);
    if (nextApp === "ggstream" || nextApp === "post-scheduler") onAppChange(nextApp);
    setShade(false);
  };

  const addToQueue = (status: "Queued" | "Published" | "Draft") => {
    const item: QueueItem = {
      id: Date.now(),
      time: schedule.split(",")[0],
      title: caption.trim() || `${postType} for ${pages[selectedPage].name}`,
      type: postType,
      status,
      photos: mediaCount,
      media: pickedMedia,
      day: Number(schedule.split(",")[1]?.trim().split(" ")[0]) || 19,
    };
    if (status === "Draft") {
      setDrafts((items) => [item, ...items]);
      showToast("Draft saved in this prototype");
    } else if (status === "Published") {
      setPostTab("Publish");
      showToast("Prototype publish complete");
    } else {
      setQueue((items) => [item, ...items]);
      setPostTab("Publish");
      showToast("Added to the prototype queue");
    }
    setCaption("");
    setMediaAttached(false);
    setMediaCount(0);
    setPickedMedia([]);
    setThumbnailAttached(false);
    setThumbnailUrl(null);
  };

  const startEdit = (item: QueueItem) => {
    setEditingId(item.id);
    setMenuId(null);
    setCaption(item.title);
    setPostType(item.type as typeof postType);
    setMediaCount(item.photos ?? 0);
    setPickedMedia(item.media ?? []);
    setMediaAttached((item.photos ?? 0) > 0);
    setSchedule(`${item.time}, 19 Dec`);
    setPostTab("Create");
  };
  const saveEdit = () => {
    setQueue((items) => items.map((item) => item.id === editingId ? { ...item, title: caption.trim() || item.title, type: postType, time: schedule.split(",")[0], photos: mediaCount, media: pickedMedia, day: Number(schedule.split(",")[1]?.trim().split(" ")[0]) || item.day } : item));
    setEditingId(null);
    setCaption("");
    setMediaCount(0);
    setMediaAttached(false);
    setPostTab("Publish");
    showToast("Changes saved in this prototype");
  };
  const cancelEdit = () => {
    setEditingId(null);
    setCaption("");
    setMediaCount(0);
    setMediaAttached(false);
    setPostTab("Publish");
  };

  const bitrateError = quality === "720p60"
    ? bitrate < 4000 ? "720p60 needs at least 4 Mbps" : bitrate > 10000 ? "720p60 max is 10 Mbps" : null
    : bitrate < 6000 ? "1080p30 needs at least 6 Mbps" : bitrate > 14000 ? "1080p30 max is 14 Mbps" : null;
  const bitrateHint = quality === "1080p30" && bitrate < 6000
    ? "1080p needs at least 6 Mbps. YouTube recommends 14 Mbps."
    : bitrate < 4000 ? "Below 4 Mbps, fast motion may look blocky." : null;
  const ggPalette = ggFamilies[ggFamily][ggTheme];
  const ggVars = {
    "--gg-bg": ggPalette.bg,
    "--gg-card": ggPalette.card,
    "--gg-card2": ggPalette.field,
    "--gg-text": ggPalette.text,
    "--gg-muted": ggPalette.muted,
    "--gg-accent": ggPalette.accent,
    "--gg-accent-text": ggPalette.accentText,
    "--gg-accent-dark": ggPalette.accentDark,
    "--gg-on-accent": ggPalette.onAccent,
    "--gg-live": "#FF3B30",
    "--gg-live-dark": "#D92D20",
  };

  return (
    <div id="prototype" className="relative mb-6 scroll-mt-28 overflow-hidden rounded-[2rem] bg-panel p-5 text-white shadow-[0_24px_70px_rgba(17,24,39,0.22)] sm:p-8 lg:p-10">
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
                {openApp === null ? (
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
                        {(Object.keys(iconCells) as PhoneApp[]).filter((id) => !dockOrder.includes(id)).map((id) => {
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
                ) : openApp === "ggstream" ? (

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
                ) : openApp === "post-scheduler" ? (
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
                ) : openApp === "phone" ? (
                  <PhoneApp key={`phone-${callTarget?.name ?? "dialer"}-${androidReset}`} showToast={showToast} initialCall={callTarget} />
                ) : openApp === "camera" ? (
                  <CameraApp key="camera" showToast={showToast} gallery={gallery} setGallery={setGallery} grant={cameraGrant} setGrant={setCameraGrant} sessionStream={cameraStream} setSessionStream={setCameraStream} onClose={() => setOpenApp(null)} />
                ) : openApp === "messages" ? (
                  <MessagesApp key={`messages-${messageTarget ?? "list"}-${androidReset}`} initialContact={messageTarget} onCall={startDummyCall} showToast={showToast} />
                ) : openApp === "contacts" ? (
                  <ContactsApp
                    key="contacts"
                    showToast={showToast}
                    onCall={startDummyCall}
                    onMessage={(name) => {
                      setMessageTarget(name);
                      openFromHome("messages");
                    }}
                  />
                ) : (
                  <ChromeApp key={`chrome-${androidReset}`} showToast={showToast} />
                )}
              </AnimatePresence>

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

              <AnimatePresence>
                {toast ? (
                  <motion.p initial={{ opacity: 0, y: 18, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.96 }} className="pointer-events-none absolute bottom-28 left-1/2 z-[60] w-max max-w-[88%] -translate-x-1/2 rounded-full bg-white px-4 py-2.5 text-center text-xs font-black text-black shadow-2xl">
                    {toast}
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
