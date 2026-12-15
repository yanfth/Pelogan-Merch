"use client";

import { useState } from "react";

export function SocialFeed() {
  const [activeTab, setActiveTab] = useState<"photos" | "videos">("photos");

  return (
    <section className="py-12 px-6">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-1">
          @THEPANTURAS
        </p>
        <h2 className="text-2xl font-black mb-4">The Panturas</h2>

        {/* Tab Switcher */}
        <div className="inline-flex border border-zinc-800 mb-8 font-mono text-[11px]">
          <button
            onClick={() => setActiveTab("photos")}
            className={`px-5 py-1.5 uppercase ${
              activeTab === "photos"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Photos
          </button>
          <button
            onClick={() => setActiveTab("videos")}
            className={`px-5 py-1.5 uppercase ${
              activeTab === "videos"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Videos
          </button>
        </div>

        {/* Preview Gambar Tengah */}
        <div className="max-w-xs mx-auto aspect-square bg-zinc-100 border border-zinc-200 flex items-center justify-center mb-6">
          <span className="font-mono text-xs text-zinc-400">
            {activeTab === "photos"
              ? "[ Instagram Photo Feed ]"
              : "[ Instagram Reels / Video ]"}
          </span>
        </div>

        {/* Tempelkan Link Instagram Anda di dalam tanda kutip href di bawah ini */}
        <a
          href="https://www.instagram.com/peloganmerch_____2911?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw=="
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full border border-zinc-800 px-6 py-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-900 transition-all hover:bg-zinc-900 hover:text-white"
        >
          Follow Instagram
        </a>
      </div>
    </section>
  );
}
