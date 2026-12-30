"use client";

import { useEffect, useState } from "react";

const TARGET_DATE = new Date("2027-01-03T00:00:00+07:00").getTime();

export function Countdown() {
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
    <section className="-mt-[60px] pt-6 pb-10 px-6 border-b border-zinc-100 bg-white">
      <div className="mx-auto max-w-4xl text-center">
        <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-4">
          COUNTDOWN TO 3 JANUARI 2027
        </p>
        <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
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
      </div>
    </section>
  );
}
