"use client";

import Image from "next/image";
import { useState } from "react";
import pelogan3 from "./Assets/Foto/Pelogan3.jpeg";

export function SocialFeed() {
  const [activeTab, setActiveTab] = useState<"photos" | "videos">("photos");

  return (
    <section className="py-12 px-6">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-1">
          @peloganmerch2911
        </p>
        <h2 className="text-2xl font-black mb-4">Pelogan 2911</h2>

        {/* Preview Gambar Tengah */}
        <div className="max-w-xs mx-auto aspect-square bg-zinc-100 border border-zinc-200 flex items-center justify-center mb-6 overflow-hidden">
          <Image
            src={pelogan3}
            alt="Pelogan 2911 Instagram Feed"
            className="w-full h-full object-cover"
          />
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
