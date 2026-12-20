"use client";

import { ArrowLeft, ChevronRight, ContactRound, EllipsisVertical, MessageCircle, Phone, Plus, Search, Star, Video } from "lucide-react";
import { useState } from "react";
import { AppShell, appBar } from "./shared";
import type { DummyCall } from "./shared";
import { contacts } from "./data";
import type { Message } from "./data";

export function ContactsApp({ onMessage, onCall, showToast }: { onMessage: (name: string) => void; onCall: (call: DummyCall) => void; showToast: (message: string) => void }) {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState(contacts);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const selected = items.find((item) => item.name === selectedName) ?? null;
  const setSelected = (item: (typeof contacts)[number] | null) => setSelectedName(item?.name ?? null);
  const filtered = items.filter((item) => `${item.name} ${item.detail}`.toLowerCase().includes(query.trim().toLowerCase()));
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
          {filtered.some((item) => item.favourite) ? <p className="px-5 pb-1 pt-3 text-xs font-black uppercase tracking-wider text-zinc-500">Favourites</p> : null}
          {filtered.filter((item) => item.favourite).map((item) => (
            <button key={item.name} type="button" onClick={() => setSelected(item)} className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-zinc-100 active:bg-zinc-200">
              <span className={`grid h-11 w-11 place-items-center rounded-full font-black text-white ${item.color}`}>{item.initials}</span>
              <span className="min-w-0 flex-1"><span className="block truncate font-black">{item.name}</span><span className="block truncate text-sm text-zinc-500">{item.detail}</span></span>
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            </button>
          ))}
          {filtered.length ? <p className="px-5 pb-1 pt-5 text-xs font-black uppercase tracking-wider text-zinc-500">All contacts</p> : <p className="px-5 py-10 text-center text-sm text-zinc-500">No contacts found</p>}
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

