import type { PrototypeApp, PrototypeScreen } from "./types";

export const pages = [
  { name: "Travel Notes", initials: "TN", color: "bg-blue-600" },
  { name: "Food Stories", initials: "FS", color: "bg-orange-600" },
  { name: "Daily Quotes", initials: "DQ", color: "bg-violet-600" },
  { name: "Style Corner", initials: "SC", color: "bg-emerald-600" },
];

export const screenshots: Record<PrototypeApp, { label: string; src: string; screen: PrototypeScreen }[]> = {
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


export const ggFamilies = [
  { name: "Ember", Dark: { bg: "#1C1917", card: "#292524", field: "#44403C", text: "#FAFAF9", muted: "#A8A29E", accent: "#F59E0B", accentText: "#FBBF24", accentDark: "#B45309", onAccent: "#000000" }, Light: { bg: "#FAF7F2", card: "#FFFFFF", field: "#F0E9DE", text: "#292524", muted: "#78716C", accent: "#D97706", accentText: "#B45309", accentDark: "#92400E", onAccent: "#000000" } },
  { name: "Mint Grove", Dark: { bg: "#14201B", card: "#1E2E26", field: "#2A3F34", text: "#E6F2E4", muted: "#9DB8A6", accent: "#7CA982", accentText: "#A7CDB0", accentDark: "#4C7A57", onAccent: "#000000" }, Light: { bg: "#F1F7ED", card: "#FFFFFF", field: "#E0EEC6", text: "#243E36", muted: "#5F7268", accent: "#243E36", accentText: "#7CA982", accentDark: "#1A2E26", onAccent: "#FFFFFF" } },
  { name: "Forest", Dark: { bg: "#34252F", card: "#3B5249", field: "#46584E", text: "#BEC5AD", muted: "#A4B494", accent: "#519872", accentText: "#A4B494", accentDark: "#2F4A3A", onAccent: "#000000" }, Light: { bg: "#F2F0E6", card: "#FFFFFF", field: "#E3E6D3", text: "#34252F", muted: "#6B7A63", accent: "#3E7C59", accentText: "#3E7C59", accentDark: "#2F4A3A", onAccent: "#FFFFFF" } },
  { name: "Ocean", Dark: { bg: "#0F172A", card: "#1E293B", field: "#334155", text: "#F1F5F9", muted: "#94A3B8", accent: "#0EA5E9", accentText: "#38BDF8", accentDark: "#0369A1", onAccent: "#000000" }, Light: { bg: "#F0F6FC", card: "#FFFFFF", field: "#DCEBF7", text: "#0F172A", muted: "#5B7186", accent: "#0284C7", accentText: "#0284C7", accentDark: "#0369A1", onAccent: "#000000" } },
  { name: "Blush", Dark: { bg: "#241418", card: "#33202A", field: "#452C38", text: "#FFF1F2", muted: "#C4A3AE", accent: "#F43F5E", accentText: "#FB7185", accentDark: "#9F1239", onAccent: "#000000" }, Light: { bg: "#FFF1F2", card: "#FFFFFF", field: "#FFE4E6", text: "#292524", muted: "#78716C", accent: "#E11D48", accentText: "#E11D48", accentDark: "#9F1239", onAccent: "#FFFFFF" } },
] as const;
