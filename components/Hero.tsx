"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import heroPhoto from "./Assets/Foto/Pelogan.jpeg";
import heroPhoto2 from "./Assets/Foto/Pelogan2.jpeg";
import heroPhoto3 from "./Assets/Foto/Pelogan3.jpeg";
import macan3d from "./Assets/png/Macan3d.png";

const slides = [
  {
    src: heroPhoto,
    alt: "Pelogan2911 Crew 1",
    position: "md:object-[center_50%]",
  },
  {
    src: heroPhoto2,
    alt: "Pelogan2911 Crew 3",
    position: "md:object-[center_35%]",
  },
  {
    src: heroPhoto3,
    alt: "Pelogan2911 Crew 4",
    position: "md:object-[center_40%]",
  },
];

export function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const nextSlide = () =>
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  return (
    <section className="relative w-full aspect-[15/10] md:aspect-auto md:h-[540px] bg-zinc-800 overflow-hidden flex items-center justify-center">
      {/* Foto Band Utama (Slider) */}
      {slides.map((slide, idx) => (
        <Image
          key={slide.alt}
          src={slide.src}
          alt={slide.alt}
          fill
          className={`object-cover object-center ${slide.position} transition-opacity duration-1000 ${
            idx === current ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          priority={idx === 0}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/60 via-zinc-900/50 to-black/70" />

      {/* Panah Slider Kiri & Kanan */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={prevSlide}
        className="absolute left-4 z-10 w-5 h-5 rounded-full bg-white/80 text-black flex items-center justify-center text-xs font-bold hover:bg-white transition-colors"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={nextSlide}
        className="absolute right-4 z-10 w-8 h-8 rounded-full bg-white/80 text-black flex items-center justify-center text-xs font-bold hover:bg-white transition-colors"
      >
        ›
      </button>

      {/* Logo Tengah Overlay: Macan 3D */}
      <div className="relative z-10 mt-12 md:mt-16 flex flex-col items-center text-center px-4">
        <div className="animate-macan-wave">
          <Image
            src={macan3d}
            alt="Macan 3D"
            className="h-44 w-44 md:h-56 md:w-56 object-contain animate-macan-surf"
            priority
          />
        </div>
      </div>
    </section>
  );
}
