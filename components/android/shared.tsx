"use client";

import { motion } from "motion/react";
import { contacts } from "./data";

export type AndroidAppId = "phone" | "camera" | "messages" | "contacts" | "chrome";

export const shell =
  "absolute inset-0 overflow-hidden bg-[#f8f9fa] text-zinc-900";
export const appBar =
  "flex items-center gap-3 bg-white px-5 pb-4 pt-12 shadow-[0_1px_0_rgba(0,0,0,0.06)]";

export function AppShell({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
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


export type DummyCall = { name: string; detail: string; initials: string; color: string };

