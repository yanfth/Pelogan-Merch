import { PillButton } from "@/components/PillButton";

const albums = [
  {
    title: "Galura Tropikalia",
    year: "2024 • EP",
    description:
      "Mini album berbahasa Sunda yang memadukan surf rock dengan ritme tropis, jaipongan, dan nuansa pesisir Jawa Barat.",
    tracks: [
      "1. Jimat",
      "2. Lasut Nyanggut",
      "3. Talak Tilu",
      "4. Balada Kapal Selam",
      "5. Kuya",
    ],
  },
  {
    title: "Ombak Banyu Asmara",
    year: "2021 • Album",
    description:
      "Album penuh kedua dengan aransemen lebih matang, memadukan surf rock, garage, dan pop melankolis khas pelabuhan.",
    tracks: [
      "1. Tafsir Mistik",
      "2. All I Want",
      "3. Balada Semburan Naga",
      "4. Jimat",
      "5. Intan",
    ],
  },
  {
    title: "Mabuk Laut",
    year: "2018 • Album",
    description:
      "Album perdana yang memperkenalkan warna gitar reverb cepat dan cerita jenaka ala anak pantai Jatinangor.",
    tracks: [
      "1. Sunshine",
      "2. Gurita Kota",
      "3. Arabesque",
      "4. Fishermen's Slut",
      "5. Queen of the South",
    ],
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
              DISCOGRAPHY
            </p>
            {full ? (
              <h1 className="text-2xl font-black leading-tight">
                The Panturas <br /> Released Music
              </h1>
            ) : (
              <h2 className="text-2xl font-black leading-tight">
                The Panturas <br /> Released Music
              </h2>
            )}
            <p className="font-mono text-xs leading-relaxed text-zinc-600">
              Dengarkan seluruh katalog album penuh, mini album (EP), hingga
              single kolaborasi terbaru di berbagai platform pemutar musik
              digital kesayangan Anda.
            </p>
            {!full && (
              <div className="pt-2">
                <PillButton href="/music">Lihat Selengkapnya</PillButton>
              </div>
            )}
          </div>

          {/* Kanan: Cover Album dipisah garis vertikal putus-putus */}
          <div className="md:col-span-7 grid grid-cols-2 divide-x divide-dashed divide-zinc-300">
            {visibleAlbums.slice(0, 2).map((album, i) => (
              <div
                key={i}
                className="px-4 flex flex-col items-center text-center"
              >
                <div className="w-36 h-36 bg-zinc-100 border border-zinc-200 mb-3 flex items-center justify-center text-[10px] font-mono text-zinc-400">
                  [ Cover Album ]
                </div>
                <h3 className="font-bold text-xs">{album.title}</h3>
                <p className="font-mono text-[10px] text-zinc-400 mb-2">
                  {album.year}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-700 hover:underline"
                >
                  <span>●</span> Listen on Spotify
                </a>
              </div>
            ))}
          </div>
        </div>

        {full && (
          <div className="mt-14 pt-12 border-t border-zinc-200 space-y-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-1">
                FULL CATALOG &amp; TRACKLIST
              </p>
              <h2 className="text-xl font-black">Daftar Album &amp; EP Lengkap</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {albums.map((album) => (
                <div
                  key={album.title}
                  className="border border-zinc-200 p-5 flex flex-col justify-between bg-zinc-50/40"
                >
                  <div>
                    <div className="aspect-square bg-zinc-100 border border-zinc-200 mb-4 flex items-center justify-center text-[10px] font-mono text-zinc-400">
                      [ Cover {album.title} ]
                    </div>
                    <p className="font-mono text-[10px] text-zinc-400">
                      {album.year}
                    </p>
                    <h3 className="font-bold text-sm mt-0.5 mb-2">
                      {album.title}
                    </h3>
                    <p className="font-mono text-[11px] leading-relaxed text-zinc-600 mb-4">
                      {album.description}
                    </p>
                    <ul className="space-y-1 font-mono text-[11px] text-zinc-700 border-t border-dashed border-zinc-300 pt-3">
                      {album.tracks.map((track) => (
                        <li key={track}>{track}</li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href="#"
                    className="mt-5 inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-700 hover:underline"
                  >
                    <span>●</span> Listen on Spotify
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
