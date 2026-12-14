"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Music", href: "/music" },
  { label: "Journal", href: "/journal" },
  { label: "Tour", href: "/tour" },
  { label: "Merch", href: "/merch" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black text-white px-6 py-3">
      <div className="mx-auto max-w-6xl flex items-center justify-between">
        <Link
          href="/"
          className="font-black tracking-tighter text-lg uppercase italic"
        >
          THE PANTURAS
        </Link>

        <nav className="hidden md:flex items-center gap-6 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`hover:text-white transition-colors ${
                  isActive ? "text-white underline underline-offset-4" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 font-mono text-xs">
          <button aria-label="Search" className="hover:text-yellow-300">
            🔍
          </button>
          <button aria-label="Cart" className="hover:text-yellow-300">
            🛒
          </button>
          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden ml-1 border border-zinc-700 px-2 py-0.5 text-[10px] uppercase tracking-wider hover:border-white"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden mt-3 pt-3 border-t border-zinc-800 flex flex-col gap-3 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`hover:text-white ${
                  isActive ? "text-white font-bold" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
