import Image from "next/image";
import { PillButton } from "@/components/PillButton";
import peloganMerchBadge from "./Assets/png/Pelogan Official Merch.png";
import bandPhoto from "./Assets/Foto/Pelogan1.jpeg";

const members = [
  { name: "Agil Boy Ahmada", role: "Vokal & Gitar" },
  { name: "Panji Nasrulloh", role: "Gitar" },
  { name: "Yakobus Nugroho Unas", role: "Bass" },
  { name: "Muhammad Arif Rahman", role: "Drum" },
];

export function About({ full = false }: { full?: boolean }) {
  return (
    <section id="about" className="py-16 px-6">
      <div className="mx-auto max-w-4xl">
        {/* Judul Dekoratif Atas */}
        <div className="text-center mb-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400 mb-1">
            {full ? "BAND PROFILE & BIOGRAPHY" : "New Article Release"}
          </p>
          {full ? (
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-wider text-amber-500">
              JAWARA PELANA
            </h1>
          ) : (
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-wider text-amber-500">
              JAWARA PELANA
            </h2>
          )}
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Badge Pelogan Official Merch Berputar 360 Derajat */}
          <div className="flex absolute -top-8 -left-4 md:-top-15 md:-left-18 z-10 w-24 h-24 md:w-45 md:h-45 items-center justify-center pointer-events-none">
            <Image
              src={peloganMerchBadge}
              alt="Pelogan Official Merch"
              className="w-full h-full object-contain animate-[spin_10s_linear_infinite_reverse]"
            />
          </div>

          {/* Kolom Kiri: Foto Persegi */}
          <div className="md:col-span-6 aspect-square bg-emerald-900/10 border border-zinc-200 flex items-center justify-center overflow-hidden">
            <Image
              src={bandPhoto}
              alt="Foto Band - Galura Tropikalia"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Kolom Kanan: Deskripsi Monospace */}
          <div className="md:col-span-6 space-y-4">
            <h3 className="text-xl font-black tracking-tight">Jawara Pelana</h3>
            <p className="font-mono text-xs leading-relaxed text-zinc-600">
              Pelogan merupakan merch store band lokal, yang mengkolaborasikan
              nuansa budaya tradisional kedalam sebuah merch. Yang nantinya akan
              menjadi sebuah karya seni pakai yang bisa digunakan dikeseharian.
            </p>
            <p className="font-mono text-xs leading-relaxed text-zinc-600">
              Lewat kolaborasi ini nantinya akan menjadikan wadah bagi kesenian
              tradisonal untuk bisa beradaptasi dengan budaya modern.
            </p>
            {!full && (
              <div className="pt-2">
                <PillButton href="/about">Lihat Selengkapnya</PillButton>
              </div>
            )}
          </div>
        </div>

        {full && (
          <div className="mt-14 pt-12 border-t border-zinc-200 space-y-10">
            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                PERJALANAN MUSIK
              </p>
              <h2 className="text-xl font-black">
                Dari Jatinangor Menjelajah Pesisir Nusantara
              </h2>
              <p className="font-mono text-xs leading-relaxed text-zinc-600">
                Berawal dari kampus di Jatinangor pada tahun 2016, The Panturas
                tumbuh dari panggung-panggung kolektif hingga festival musik
                lintas kota dan mancanegara. Setelah merilis album debut{" "}
                <em>Mabuk Laut</em> (2018) dan <em>Ombak Banyu Asmara</em>{" "}
                (2021), mereka terus memperluas lanskap bunyi lewat mini album{" "}
                <em>Galura Tropikalia</em> (2024) yang kental memadukan lirik
                berbahasa Sunda dengan energi surf rock modern.
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-4">
                PERSONEL
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {members.map((member) => (
                  <div
                    key={member.name}
                    className="border border-zinc-200 p-4 bg-zinc-50/50"
                  >
                    <p className="font-bold text-xs text-zinc-900">
                      {member.name}
                    </p>
                    <p className="font-mono text-[10px] text-zinc-500 mt-1">
                      {member.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <PillButton href="/music">Jelajahi Musik</PillButton>
              <PillButton href="/">Kembali ke Home</PillButton>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
