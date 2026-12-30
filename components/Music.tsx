import { PillButton } from "@/components/PillButton";

const albums = [
  {
    title: "Pelogan Article release 1.0",
    year: "2911 • 2026",
    description:
      "berawal dari sekelompok pemuda yang memiliki ketertarikan terhadap budaya, dunia kesenian, dan skena musik. Berangkat dari kesamaan minat tersebut, mereka berkolaborasi membentuk sebuah brand merchandise yang memadukan unsur kesenian dan budaya lokal dengan karakter visual musik surf rock, khususnya Jawaraplana.Unsur budaya lokal diinterpretasikan kembali ke dalam karya visual dan produk apparel dengan sentuhan estetika alternatif. PELOGAN hadir sebagai ruang ekspresi kreatif yang mempertemukan warisan budaya dengan semangat musik dan gaya hidup generasi muda.",
    tracks: ["• Jacob", "• Boy", "• Panji", "• Arif", "• vincent"],
  },
];

export function Music({ full = false }: { full?: boolean }) {
  const visibleAlbums = full ? albums : albums.slice(0, 2);

  return (
    <section id="music" className="py-16 px-6">
      <div className="mx-auto max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          {/* Kiri: Penjelasan Rilisan */}
          <div className="md:col-span-5 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
              Story Of Pelogan
            </p>
            {full ? (
              <h1 className="text-2xl font-black leading-tight">
                THE BECOMING <br /> OF PELOGAN
              </h1>
            ) : (
              <h2 className="text-2xl font-black leading-tight">
                THE BECOMING <br /> OF PELOGAN
              </h2>
            )}
            <p className="font-mono text-xs leading-relaxed text-zinc-600">
              Sebuah karya seni visual yang memadukan kebudayan musik jawa dan
              juga band lokal asal gresik The Jamshot. Memadukan lantunan musik
              kedalam sebuah seni berpakaian anak muda jaman sekarang.
            </p>
            {!full && (
              <div className="pt-2">
                <PillButton href="/music">Lihat Selengkapnya</PillButton>
              </div>
            )}
          </div>

          {/* Kanan: Daftar Album */}
          <div className="md:col-span-7 space-y-4">
            {visibleAlbums.map((album) => (
              <div
                key={album.title}
                className="border border-zinc-200 p-5 bg-white space-y-2"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-base font-black">{album.title}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    {album.year}
                  </span>
                </div>
                <p className="font-mono text-xs text-zinc-600 leading-relaxed">
                  {album.description}
                </p>
                <ul className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-1 font-mono text-[11px] text-zinc-500">
                  {album.tracks.map((track) => (
                    <li key={track}>{track}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
