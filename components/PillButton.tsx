import Link from "next/link";
import React from "react";

export function PillButton({
  children,
  dark = false,
  href,
  onClick,
}: {
  children: React.ReactNode;
  dark?: boolean;
  href?: string;
  onClick?: () => void;
}) {
  const className = `inline-block rounded-full border px-6 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-all ${
    dark
      ? "border-white text-white hover:bg-white hover:text-black"
      : "border-zinc-800 text-zinc-900 hover:bg-zinc-900 hover:text-white"
  }`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={className}>
      {children}
    </button>
  );
}
