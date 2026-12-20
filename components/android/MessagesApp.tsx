"use client";

import { ArrowLeft, ContactRound, MessageCircle, Mic, Phone, Plus, Search, Send, Video } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppShell, appBar } from "./shared";
import type { DummyCall } from "./shared";
import { initialConversations, withConversation, contacts } from "./data";
import type { Message } from "./data";

export function MessagesApp({ initialContact, onCall, showToast }: { initialContact: string | null; onCall: (call: DummyCall) => void; showToast: (message: string) => void }) {
  const [conversations, setConversations] = useState(() => withConversation(initialConversations, initialContact));
  const [activeName, setActiveName] = useState<string | null>(initialContact);
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const [newChat, setNewChat] = useState(false);
  const [toQuery, setToQuery] = useState("");
  const attachRef = useRef<HTMLInputElement | null>(null);
  const attachedUrls = useRef<string[]>([]);
  useEffect(() => () => { attachedUrls.current.forEach((url) => URL.revokeObjectURL(url)); }, []);
  const openChat = (name: string) => {
    setConversations((items) => withConversation(items, name));
    setNewChat(false);
    setActiveName(name);
  };
  const attachMedia = (files: FileList | null) => {
    if (!files?.length || !active) return;
    const accepted: Message[] = [];
    let rejected = 0;
    for (const file of Array.from(files)) {
      const kind = file.type.startsWith("image/") ? "image" as const : file.type.startsWith("video/") ? "video" as const : file.type.startsWith("audio/") ? "audio" as const : null;
      if (!kind || file.size > 20 * 1024 * 1024) { rejected += 1; continue; }
      const url = URL.createObjectURL(file);
      attachedUrls.current.push(url);
      accepted.push({ from: "me", text: "", time: "now", media: { url, kind, name: file.name } });
    }
    if (accepted.length) {
      setConversations((items) => items.map((item) => item.name === active.name ? { ...item, messages: [...item.messages, ...accepted] } : item));
    }
    if (rejected && accepted.length) showToast(`${accepted.length} attached, ${rejected} skipped (media only, 20 MB max each)`);
    else if (rejected) showToast("Pick image, video, or audio files up to 20 MB each");
    else showToast("Media attached for this session only");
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
      { name: "Aarav Sharma", detail: "+977 123123123", color: "bg-blue-600" },
      { name: "Anisha Gurung", detail: "+977 123123124", color: "bg-emerald-600" },
      { name: "Bibek Thapa", detail: "+977 123123125", color: "bg-amber-600" },
      { name: "Mum", detail: "+977 123123126", color: "bg-emerald-600" },
      { name: "Priya Karki", detail: "+977 123123127", color: "bg-rose-600" },
      { name: "Sagar Rai", detail: "+977 123123128", color: "bg-cyan-700" },
    ].filter((item) => `${item.name} ${item.detail}`.toLowerCase().includes(toQuery.trim().toLowerCase()));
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
            <button type="button" onClick={() => showToast("Group chats are simulated in this prototype")} className="mt-4 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#3d4468] font-medium active:scale-[0.98]">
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
                  <button type="button" onClick={() => openChat(item.name)} className="mb-1 flex w-full items-center gap-4 rounded-3xl bg-[#262a33] px-4 py-3.5 text-left transition hover:bg-[#2e333f] active:scale-[0.99]">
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
            {!active.messages.length ? <p className="py-10 text-center text-sm text-zinc-500">No messages yet. Say hello below.</p> : null}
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
            <input ref={attachRef} type="file" accept="image/*,video/*,audio/*" multiple className="hidden" onChange={(event) => { attachMedia(event.target.files); event.target.value = ""; }} />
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
            const preview = last ? (last.text || (last.media ? `${last.media.kind[0].toUpperCase()}${last.media.kind.slice(1)} attached` : "")) : "No messages yet";
            return (
              <button key={item.name} type="button" onClick={() => { setActiveName(item.name); setConversations((items) => items.map((entry) => entry.name === item.name ? { ...entry, unread: 0 } : entry)); }} className="flex w-full items-center gap-3 px-5 py-3.5 text-left transition hover:bg-zinc-100 active:bg-zinc-200">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-black text-white ${item.color}`}>{item.initials}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-3"><span className="truncate font-black">{item.name}</span><span className="text-xs text-zinc-500">{last?.time ?? ""}</span></span>
                  <span className="mt-0.5 flex items-center gap-2"><span className={`min-w-0 flex-1 truncate text-sm ${item.unread ? "font-bold text-zinc-900" : "text-zinc-500"}`}>{preview}</span>{item.unread ? <span className="grid h-5 min-w-5 place-items-center rounded-full bg-blue-600 px-1 text-[10px] font-black text-white">{item.unread}</span> : null}</span>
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

