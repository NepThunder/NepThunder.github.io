import type { AndroidAppId } from "../AndroidApps";

export type PrototypeApp = "ggstream" | "post-scheduler";
export type PhoneAppId = PrototypeApp | AndroidAppId;
export type PrototypeScreen =
  | "gg-ready"
  | "gg-live"
  | "gg-recording"
  | "gg-settings"
  | "post-create"
  | "post-publish"
  | "post-connect"
  | "post-insights";

export type QueueItem = {
  id: number;
  time: string;
  title: string;
  type: string;
  status: "Queued" | "Published" | "Draft";
  photos?: number;
  day?: number;
  media?: { url: string; type: "image" | "video"; name: string }[];
};

