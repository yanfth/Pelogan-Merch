import { PillButton } from "@/components/PillButton";

const products = [
  {
    name: "Little Shark Croptop by The Panturas",
    price: "Rp 250.000",
    desc: "Bahan katun combed 24s dengan sablon plastisol berkualitas tinggi. Tersedia dalam ukuran S, M, L, dan XL.",
  },
  {
    name: "Galura Tropikalia Heavyweight Tee",
    price: "Rp 275.000",
    desc: "Kaos lengan pendek edisi rilisan Galura Tropikalia berbahan katun 20s dengan grafis eksklusif.",
  },
  {
    name: "Ombak Banyu Asmara Vinyl 12\"",
    price: "Rp 450.000",
    desc: "Piringan hitam edisi kolektor lengkap dengan booklet lirik dan catatan produksi.",
  },
  {
    name: "Pelogan Surf Club Tote Bag",
    price: "Rp 150.000",
    desc: "Tas kanvas tebal siap menemani aktivitas harian dan konser Anda.",
  },
];

export function Merch({ full = false }: { full?: boolean }) {
  return (
    <section id="merch" className="py-16 px-6 border-t border-zinc-100">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-1">
            OFFICIAL STORE
          </p>
          {full ? (
            <h1 className="text-2xl font-black">
              The Panturas Official Merchandise
            </h1>
          ) : (
            <h2 className="text-2xl font-black">
              The Panturas Official Merchandise
            </h2>
          )}
        </div>

        <div className="relative flex items-center justify-between gap-6">
          <button className="w-7 h-7 bg-black text-white flex items-center justify-center text-xs shrink-0">
            ‹
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center w-full">
            {/* Foto Produk Kiri */}
            <div className="md:col-span-6 aspect-square bg-zinc-50 border border-zinc-200 flex items-center justify-center p-6">
              <span className="font-mono text-xs text-zinc-400">
                [ Foto Kaos - Little Shark Croptop ]
              </span>
            </div>

            {/* Detail Produk Kanan */}
            <div className="md:col-span-6 space-y-3">
              <h3 className="text-xl font-black leading-snug">
                Little Shark Croptop by The Panturas
              </h3>
              <p className="font-mono text-sm font-bold text-zinc-800">
                Rp 250.000
              </p>
              <p className="font-mono text-xs text-zinc-500 leading-relaxed">
                Bahan katun combed 24s dengan sablon plastisol berkualitas
                tinggi. Tersedia dalam ukuran S, M, L, dan XL.
              </p>
              <div className="pt-2">
                <PillButton>Buy Now</PillButton>
              </div>
            </div>
          </div>

          <button className="w-7 h-7 bg-black text-white flex items-center justify-center text-xs shrink-0">
            ›
          </button>
        </div>

        {!full ? (
          <div className="text-center mt-10">
            <PillButton href="/merch">Lihat Selengkapnya</PillButton>
          </div>
        ) : (
          <div className="mt-14 pt-12 border-t border-zinc-200">
            <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-1">
              ALL PRODUCTS
            </p>
            <h2 className="text-xl font-black mb-6">Katalog Lengkap</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {products.map((item) => (
                <div
                  key={item.name}
                  className="border border-zinc-200 p-5 flex flex-col justify-between bg-zinc-50/40"
                >
                  <div>
                    <div className="aspect-square bg-zinc-100 border border-zinc-200 mb-4 flex items-center justify-center text-xs font-mono text-zinc-400">
                      [ {item.name} ]
                    </div>
                    <h3 className="font-bold text-sm">{item.name}</h3>
                    <p className="font-mono text-xs font-bold text-zinc-800 mt-1">
                      {item.price}
                    </p>
                    <p className="font-mono text-[11px] text-zinc-500 leading-relaxed mt-2">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-4">
                    <PillButton>Buy Now</PillButton>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
