import Image from "next/image";
import macan3d from "./Assets/png/Macan3d.png";

export function Hero() {
  return (
    <section className="relative w-full h-[460px] md:h-[540px] bg-zinc-800 overflow-hidden flex items-center justify-center">
      {/* Placeholder Foto Band Utama */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/70 via-zinc-900/60 to-black/70 flex items-center justify-center">
        <span className="font-mono text-xs text-white/40 uppercase tracking-widest">
          [ Hero Banner Foto Personel The Panturas ]
        </span>
      </div>

      {/* Panah Slider Kiri & Kanan */}
      <button className="absolute left-4 z-10 w-8 h-8 rounded-full bg-white/80 text-black flex items-center justify-center text-xs font-bold hover:bg-white">
        ‹
      </button>
      <button className="absolute right-4 z-10 w-8 h-8 rounded-full bg-white/80 text-black flex items-center justify-center text-xs font-bold hover:bg-white">
        ›
      </button>

      {/* Logo Tengah Overlay: Macan 3D */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        {/* Macan 3D: Gelombang Kanan-Kiri Selalu Aktif + Putaran 360 Derajat */}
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
