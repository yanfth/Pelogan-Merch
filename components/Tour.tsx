import { PillButton } from "@/components/PillButton";

const gigs = [
  {
    show: "Pesta Pora 2026",
    time: "20 SEP 2026 • 21:00",
    loc: "Gambir Expo, Jakarta",
    status: "Tickets Available",
  },
  {
    show: "Swara Prambanan",
    time: "04 OKT 2026 • 20:30",
    loc: "Candi Prambanan, Yogyakarta",
    status: "Tickets Available",
  },
  {
    show: "Cherrypop Festival",
    time: "18 OKT 2026 • 19:45",
    loc: "Lapangan Panahan, Bandung",
    status: "Limited",
  },
  {
    show: "Soundrenaline",
    time: "02 NOV 2026 • 22:00",
    loc: "GWK Cultural Park, Bali",
    status: "Tickets Available",
  },
  {
    show: "Galura Pesisir Tour - Surabaya",
    time: "14 NOV 2026 • 20:00",
    loc: "Jatim Expo, Surabaya",
    status: "Tickets Available",
  },
  {
    show: "Galura Pesisir Tour - Semarang",
    time: "21 NOV 2026 • 20:00",
    loc: "Marina Convention Center, Semarang",
    status: "Coming Soon",
  },
];

export function Tour({ full = false }: { full?: boolean }) {
  const visibleGigs = full ? gigs : gigs.slice(0, 4);

  return (
    <section id="tour" className="py-20 px-6">
      <div className="mx-auto max-w-4xl relative">
        <div className="text-center mb-12">
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-1">
            UPCOMING GIGS
          </p>
          {full ? (
            <h1 className="text-2xl md:text-3xl font-black uppercase">
              SHOW DATES
            </h1>
          ) : (
            <h2 className="text-2xl md:text-3xl font-black uppercase">
              SHOW DATES
            </h2>
          )}
          <p className="font-mono text-[11px] text-zinc-500 mt-1">
            Jadwal penampilan langsung terdekat kami di kota Anda.
          </p>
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
