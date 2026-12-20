"use client";

import { useEffect, useRef, useState } from "react";
import { pages } from "../data";
import type { QueueItem } from "../types";

export type PostTab = "Create" | "Publish" | "Drafts" | "Insights" | "Connect";

export function usePostSchedulerState({ showToast }: { showToast: (message: string) => void }) {
  const postTabHistory = useRef<PostTab[]>([]);
  const lastPostTab = useRef<PostTab>("Create");
  const [postTab, setPostTab] = useState<PostTab>("Create");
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

  useEffect(() => {
    if (lastPostTab.current !== postTab) {
      postTabHistory.current.push(lastPostTab.current);
      lastPostTab.current = postTab;
    }
  }, [postTab]);

  const goBackTab = (): boolean => {
    const previous = postTabHistory.current.pop();
    if (previous && previous !== postTab) {
      lastPostTab.current = previous;
      setPostTab(previous);
      return true;
    }
    return false;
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

  return {
    postTab, setPostTab, goBackTab, selectedPage, setSelectedPage, postType, setPostType,
    caption, setCaption, mediaAttached, setMediaAttached, aiLabel, setAiLabel, schedule, setSchedule,
    queuePaused, setQueuePaused, queue, setQueue, editingId, setEditingId, menuId, setMenuId,
    mediaCount, setMediaCount, thumbnailAttached, setThumbnailAttached, pickedMedia, setPickedMedia,
    thumbnailUrl, setThumbnailUrl, mediaInputRef, thumbnailInputRef, handlePickedFiles,
    datePicker, setDatePicker, publishFilter, setPublishFilter, filterDays, setFilterDays,
    filterMode, setFilterMode, drafts, setDrafts, addToQueue, startEdit, saveEdit, cancelEdit,
  };
}

export type PostSchedulerState = ReturnType<typeof usePostSchedulerState>;
