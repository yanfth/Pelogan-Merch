"use client";

import { useEffect, useState } from "react";
import { PillButton } from "@/components/PillButton";

const TARGET_DATE = new Date("2027-01-03T00:00:00+07:00").getTime();

const gigs = [
  {
    show: "Banyu Langit Expo",
    time: "3 Januari 2026 • 08.00",
    loc: "Jl.Proklamasi Gresik Jawatimur Indonesia",
    status: "Incoming",
  },
  {
    show: "Banyu Langit Expo",
    time: "4 Januari 2026 • 08.00",
    loc: "Jl.Proklamasi Gresik Jawatimur Indonesia",
    status: "Incoming",
  },
];

export function Tour({ full = false }: { full?: boolean }) {
  const visibleGigs = full ? gigs : gigs.slice(0, 4);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const diff = Math.max(0, TARGET_DATE - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="tour" className="py-20 px-6">
      <div className="mx-auto max-w-4xl relative">
        <div className="text-center mb-12">
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-1">
            UPCOMING STORE
          </p>
          {full ? (
            <h1 className="text-2xl md:text-3xl font-black uppercase">
              LAUNCHING MERCH DATE
            </h1>
          ) : (
            <h2 className="text-2xl md:text-3xl font-black uppercase">
              LAUNCHING MERCH DATE
            </h2>
          )}
          <p className="font-mono text-[11px] text-zinc-500 mt-1">
            Jadwal Penjualan Offline Pelogan Merch.
          </p>
        </div>

        {/* Countdown Menuju 3 Januari 2027 */}
        <div className="mb-10 grid grid-cols-4 gap-3 max-w-md mx-auto">
          {[
            { label: "Hari", value: timeLeft.days },
            { label: "Jam", value: timeLeft.hours },
            { label: "Menit", value: timeLeft.minutes },
            { label: "Detik", value: timeLeft.seconds },
          ].map((item) => (
            <div
              key={item.label}
              className="border border-zinc-200 bg-white py-3 px-2 text-center"
            >
              <span className="block font-['Bitcube',monospace] text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900">
                {String(item.value).padStart(2, "0")}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400 mt-1">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Header Kolom Tabel */}
        <div className="hidden md:grid grid-cols-12 pb-3 border-b border-zinc-300 font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400">
          <div className="col-span-3">SHOW</div>
          <div className="col-span-3">TIME</div>
          <div className="col-span-4">LOCATION</div>
          <div className="col-span-2 text-right">
            {full ? "TICKET / STATUS" : "INFO / DETAIL"}
          </div>
        </div>

        {/* Baris Jadwal */}
        <div className="divide-y divide-zinc-200 border-b border-zinc-300">
          {visibleGigs.map((gig, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-12 py-4 items-center gap-2 font-mono text-xs"
            >
              <div className="md:col-span-3 font-bold text-zinc-900">
                {gig.show}
                {full && (
                  <p className="text-[10px] font-normal text-zinc-400 mt-0.5">
                    {gig.status}
                  </p>
                )}
              </div>
              <div className="md:col-span-3 text-zinc-500">{gig.time}</div>
              <div className="md:col-span-4 text-zinc-600">{gig.loc}</div>
              <div className="md:col-span-2 md:text-right pt-2 md:pt-0">
                <PillButton>Detail</PillButton>
              </div>
            </div>
          ))}
        </div>

        {!full && (
          <div className="text-center mt-8">
            <PillButton href="/tour">Lihat Selengkapnya</PillButton>
          </div>
        )}
      </div>
    </section>
  );
}
