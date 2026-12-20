"use client";

import { useEffect, useRef, useState } from "react";
import type { CameraGrant, DummyCall, GalleryItem } from "../../AndroidApps";
import type { PhoneAppId, PrototypeApp } from "../types";

export type Place = { city: string; temperature: number | null; timezone: string | null };

export function usePhoneShellState({ onAppChange }: { onAppChange: (app: PrototypeApp) => void }) {
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [openApp, setOpenApp] = useState<PhoneAppId | null>(null);
  const [messageTarget, setMessageTarget] = useState<string | null>(null);
  const [callTarget, setCallTarget] = useState<DummyCall | null>(null);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [cameraGrant, setCameraGrant] = useState<CameraGrant>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [shadeOpen, setShadeOpen] = useState(false);
  const [shadeProgress, setShadeProgress] = useState(0);
  const [shadeDragging, setShadeDragging] = useState(false);
  const shadeDrag = useRef<{ pointerId: number; startY: number; startProgress: number; moved: number } | null>(null);
  const suppressShadeClick = useRef(false);
  const [notificationsCleared, setNotificationsCleared] = useState(false);
  const [iconCells, setIconCells] = useState<Record<PhoneAppId, { col: number; row: number }>>({
    ggstream: { col: 0, row: 0 },
    "post-scheduler": { col: 1, row: 0 },
    phone: { col: 0, row: 1 },
    camera: { col: 1, row: 1 },
    messages: { col: 2, row: 1 },
    contacts: { col: 3, row: 1 },
    chrome: { col: 0, row: 2 },
  });
  const [dockOrder, setDockOrder] = useState<(PhoneAppId | null)[]>(["phone", "camera", "messages", "contacts", "chrome"]);
  const [iconDrag, setIconDrag] = useState<{ id: PhoneAppId; x: number; y: number } | null>(null);
  const iconDragRef = useRef<{ id: PhoneAppId; startX: number; startY: number; moved: number; x: number; y: number } | null>(null);
  const dockRef = useRef<HTMLDivElement | null>(null);
  const suppressIconClick = useRef(false);
  const gestureStart = useRef<{ x: number; y: number } | null>(null);
  const [backSwipe, setBackSwipe] = useState(0);
  const [androidReset, setAndroidReset] = useState(0);
  const androidBackUsed = useRef(false);
  const homeGridRef = useRef<HTMLDivElement | null>(null);

  const startIconDrag = (id: PhoneAppId, event: React.PointerEvent<HTMLButtonElement>) => {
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
      const occupant = (Object.keys(iconCells) as PhoneAppId[]).find((id) => id !== drag.id && !dockOrder.includes(id) && iconCells[id].col === col && iconCells[id].row === row);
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
  const iconStyle = (id: PhoneAppId): React.CSSProperties => {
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
  const [place, setPlace] = useState<Place>({
    city: "Kathmandu",
    temperature: 18,
    timezone: null,
  });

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

  const openFromHome = (nextApp: PhoneAppId) => {
    androidBackUsed.current = false;
    setOpenApp(nextApp);
    if (nextApp === "ggstream" || nextApp === "post-scheduler") onAppChange(nextApp);
    setShade(false);
  };

  const startDummyCall = (call: DummyCall) => { setCallTarget(call); openFromHome("phone"); };

  return {
    toast, showToast, openApp, setOpenApp, messageTarget, setMessageTarget, callTarget, setCallTarget,
    startDummyCall, gallery, setGallery, cameraGrant, setCameraGrant, cameraStream, setCameraStream,
    shadeOpen, shadeProgress, shadeDragging, suppressShadeClick, setShade, startShadeDrag, moveShadeDrag, endShadeDrag,
    notificationsCleared, setNotificationsCleared, iconCells, dockOrder, dockRef, iconDrag, homeGridRef,
    suppressIconClick, startIconDrag, moveIconDrag, endIconDrag, iconStyle,
    gestureStart, backSwipe, setBackSwipe, androidReset, setAndroidReset, androidBackUsed,
    quickSettings, setQuickSettings, clock, dateLabel, place, openFromHome,
  };
}

export type PhoneShellState = ReturnType<typeof usePhoneShellState>;
