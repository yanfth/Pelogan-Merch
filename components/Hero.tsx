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

      {/* Logo Tengah Overlay */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] italic">
          THE PANTURAS
        </h1>
      </div>
    </section>
  );
}
