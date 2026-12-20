"use client";

import { Camera, ContactRound, Globe, MessageCircle, Phone } from "lucide-react";
import type { AndroidAppId } from "./shared";

export type Message = { from: "them" | "me"; text: string; time: string; media?: { url: string; kind: "image" | "video" | "audio"; name: string } };
export type Conversation = { name: string; initials: string; color: string; unread?: number; messages: Message[] };

export const initialConversations: Conversation[] = [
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


export const conversationDirectory: Record<string, { initials: string; color: string }> = {
  "Aarav Sharma": { initials: "AS", color: "bg-blue-600" },
  "Anisha Gurung": { initials: "AG", color: "bg-emerald-600" },
  "Bibek Thapa": { initials: "BT", color: "bg-amber-600" },
  "Design Team": { initials: "DT", color: "bg-violet-600" },
  Mum: { initials: "M", color: "bg-emerald-600" },
  "Priya Karki": { initials: "PK", color: "bg-rose-600" },
  "Sagar Rai": { initials: "SR", color: "bg-cyan-700" },
  "Tek Narayan Chaudhary": { initials: "TC", color: "bg-zinc-800" },
};

export function withConversation(items: Conversation[], name: string | null): Conversation[] {
  if (!name || items.some((item) => item.name === name)) return items;
  const entry = conversationDirectory[name];
  if (!entry) return items;
  return [{ name, initials: entry.initials, color: entry.color, messages: [] }, ...items];
}


export const contacts = [
  { name: "Aarav Sharma", detail: "Mobile · +977 123123123", initials: "AS", color: "bg-blue-600", favourite: true },
  { name: "Anisha Gurung", detail: "Mobile · +977 123123124", initials: "AG", color: "bg-emerald-600" },
  { name: "Priya Karki", detail: "Mobile · +977 123123127", initials: "PK", color: "bg-rose-600", favourite: true },
  { name: "Bibek Thapa", detail: "Work · +977 123123125", initials: "BT", color: "bg-amber-600" },
  { name: "Design Team", detail: "Group · +977 123123129", initials: "DT", color: "bg-violet-600" },
  { name: "Mum", detail: "Mobile · +977 123123126", initials: "M", color: "bg-emerald-600", favourite: true },
  { name: "Sagar Rai", detail: "Mobile · +977 123123128", initials: "SR", color: "bg-cyan-700" },
  { name: "Tek Narayan Chaudhary", detail: "Contact in CV", initials: "TC", color: "bg-zinc-800", favourite: true },
];


export const suggestedCallers = [
  { name: "Aarav Sharma", detail: "Mobile · 123123123", initials: "A", color: "bg-emerald-800", calls: "12 calls" },
  { name: "Priya Karki", detail: "Mobile · 123123127", initials: "P", color: "bg-teal-800", calls: "9 calls" },
  { name: "Mum", detail: "Mobile · 123123126", initials: "M", color: "bg-violet-800", calls: "8 calls" },
  { name: "Bibek Thapa", detail: "Work · 123123125", initials: "B", color: "bg-amber-800", calls: "6 calls" },
  { name: "Sagar Rai", detail: "Mobile · 123123128", initials: "S", color: "bg-blue-800", calls: "5 calls" },
  { name: "Design Team", detail: "Group · 123123129", initials: "D", color: "bg-rose-800", calls: "4 calls" },
];


export const androidApps: { id: AndroidAppId; label: string; icon: typeof Camera; className: string }[] = [
  { id: "phone", label: "Phone", icon: Phone, className: "bg-emerald-500 text-white" },
  { id: "camera", label: "Camera", icon: Camera, className: "bg-zinc-800 text-white" },
  { id: "messages", label: "Messages", icon: MessageCircle, className: "bg-blue-600 text-white" },
  { id: "contacts", label: "Contacts", icon: ContactRound, className: "bg-sky-500 text-white" },
  { id: "chrome", label: "Browser", icon: Globe, className: "bg-white text-blue-600" },
];
