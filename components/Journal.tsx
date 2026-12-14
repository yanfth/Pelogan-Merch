import { PillButton } from "@/components/PillButton";

const posts = [
  {
    title: "Catatan Perjalanan Tur Pesisir Utara",
    date: "12 NOV 2024",
    category: "TOUR DIARY",
    excerpt:
      "Menyusuri jalur pantura dari Cirebon hingga Gresik, bertemu kolektif lokal, serta merekam momen hangat di belakang panggung.",
  },
  {
    title: "Di Balik Layar Rekaman Galura Tropikalia",
    date: "28 OKT 2024",
    category: "STUDIO NOTES",
    excerpt:
      "Eksperimen eksplorasi instrumen tradisional Sunda dengan ampli gitar reverb dan ketukan surf rock di studio rekaman.",
  },
  {
    title: "Arsip Panggung & Visual Art Showcase",
    date: "04 OKT 2024",
    category: "EXHIBITION",
    excerpt:
      "Kurasi poster tur, zine, dan ilustrasi sampul rilisan yang menghidupkan dunia visual The Panturas sejak 2016.",
  },
  {
    title: "Sesi Akustik Pelabuhan Bersama Komunitas",
    date: "19 SEP 2024",
    category: "SESSION",
    excerpt:
      "Pertunjukan intim tanpa sekat di tepi dermaga bersama kawan-kawan komunitas musik independen pesisir.",
  },
  {
    title: "Cerita di Balik Pembuatan Video Musik Jimat",
    date: "02 SEP 2024",
    category: "BEHIND THE SCENES",
    excerpt:
      "Mengangkat estetika film aksi retro dan mitos lokal ke dalam visual video musik terbaru.",
  },
  {
    title: "Rangkuman Festival Musim Panas 2024",
    date: "15 AGU 2024",
    category: "RECAP",
    excerpt:
      "Kilas balik penampilan enerjik di berbagai panggung festival lintas daerah sepanjang pertengahan tahun.",
  },
];

export function Journal({ full = false }: { full?: boolean }) {
  const visiblePosts = full ? posts : posts.slice(0, 3);

  return (
    <section id="journal" className="py-16 px-6">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-1">
          GALLERY &amp; STORIES
        </p>
        {full ? (
          <h1 className="text-2xl font-black mb-10">Los Panturas Journal</h1>
        ) : (
          <h2 className="text-2xl font-black mb-10">Los Panturas Journal</h2>
        )}

        <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {visiblePosts.map((post, i) => (
            <article key={post.title} className="group">
              <div className="aspect-square bg-zinc-100 border border-zinc-200 mb-3 overflow-hidden flex items-center justify-center">
                <span className="font-mono text-xs text-zinc-400 group-hover:scale-105 transition-transform">
                  [ Foto Journal {i + 1} ]
                </span>
              </div>
              <p className="font-mono text-[10px] text-zinc-400 mb-1">
                {post.date}
                {full ? ` • ${post.category}` : ""}
              </p>
              <h3 className="font-mono text-xs font-bold leading-snug group-hover:underline">
                {post.title}
              </h3>
              {full && (
                <p className="font-mono text-[11px] leading-relaxed text-zinc-600 mt-2">
                  {post.excerpt}
                </p>
              )}
            </article>
          ))}
        </div>

        {!full && (
          <div className="mt-10">
            <PillButton href="/journal">Lihat Selengkapnya</PillButton>
          </div>
        )}
      </div>
    </section>
  );
}
