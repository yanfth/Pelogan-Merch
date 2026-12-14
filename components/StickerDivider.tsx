export function StickerDivider() {
  const icons = ["🌴", "🏄", "🎸", "⛵", "🐚", "⚓", "🥁", "🌊", "🥥", "☀️"];
  return (
    <div className="w-full overflow-hidden py-8 border-y border-zinc-100 select-none">
      <div className="mx-auto max-w-6xl px-6 flex items-center justify-between text-2xl opacity-85">
        {icons.map((icon, i) => (
          <span
            key={i}
            className="grayscale-[20%] hover:scale-125 transition-transform"
          >
            {icon}
          </span>
        ))}
      </div>
    </div>
  );
}
