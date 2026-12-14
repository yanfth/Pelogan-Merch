export function MusicVideo() {
  return (
    <section className="bg-black text-white py-20 px-6 text-center">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400 mb-2">
          FEATURED MUSIC VIDEO
        </p>
        <h2 className="text-2xl md:text-3xl font-black uppercase tracking-wider mb-8">
          JIMAT (OFFICIAL MUSIC VIDEO)
        </h2>

        {/* Embed Video Placeholder */}
        <div className="aspect-video w-full bg-zinc-900 border border-zinc-800 flex flex-col items-center justify-center relative group cursor-pointer">
          <div className="w-16 h-11 rounded-xl bg-red-600 flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">
            ▶
          </div>
          <span className="font-mono text-xs text-zinc-400 mt-3">
            Tonton di YouTube • The Panturas Official
          </span>
        </div>
      </div>
    </section>
  );
}
