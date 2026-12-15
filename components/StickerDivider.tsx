export function StickerDivider() {
  const icons = ["🌴", "🏄", "🎸", "⛵", "🐚", "⚓", "🥁", "🌊", "🥥", "☀️"];

  // === TEMPAT FOTO DARI FOLDER public/assets (DINONAKTIFKAN SEMENTARA) ===
  // Untuk mengaktifkan: hapus komentar pada `images` dan bagian `<img ... />` di bawah,
  // lalu beri komentar pada bagian `icons`.
  // const images = [
  //   "/assets/foto-1.png",
  //   "/assets/foto-2.png",
  //   "/assets/foto-3.png",
  //   "/assets/foto-4.png",
  //   "/assets/foto-5.png",
  // ];

  return (
    <div className="w-full overflow-hidden py-8 border-y border-zinc-100 select-none">
      <div className="animate-marquee items-center gap-16 text-2xl opacity-85">
        {/* Sementara menggunakan Icon */}
        {[...icons, ...icons].map((icon, i) => (
          <span
            key={i}
            className="shrink-0 hover:grayscale transition-all"
          >
            {icon}
          </span>
        ))}

        {/* Kode Gambar dari folder /assets (Dinonaktifkan sementara)
        {[...images, ...images].map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Sticker ${i + 1}`}
            className="h-10 w-10 shrink-0 object-contain hover:grayscale transition-all"
          />
        ))}
        */}
      </div>
    </div>
  );
}
