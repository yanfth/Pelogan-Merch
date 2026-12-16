import Image from "next/image";
import macan1 from "./Assets/png/Macan1.png";
import macan2 from "./Assets/png/Macan2.png";
import macan3 from "./Assets/png/Macan3.png";
import macan4 from "./Assets/png/Macan4.png";

export function StickerDivider() {
  const images = [macan1, macan2, macan3, macan4];

  // Ulangi pola 1-4 agar memenuhi lebar layar, lalu gandakan 2x untuk loop marquee
  const pattern = [...images, ...images, ...images, ...images];

  return (
    <div className="w-full overflow-hidden py-8 border-y border-zinc-100 select-none">
      <div className="animate-marquee items-center gap-16 pr-16 opacity-85">
        {[...pattern, ...pattern].map((src, i) => (
          <Image
            key={i}
            src={src}
            alt={`Macan ${(i % images.length) + 1}`}
            width={55}
            height={55}
            className="h-12 w-12 shrink-0 object-contain hover:grayscale transition-all"
          />
        ))}
      </div>
    </div>
  );
}
