"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import keranjangIcon from "./Assets/png/Keranjang.png";
import logoText from "./Assets/png/LogoText.png";
import profileIcon from "./Assets/png/Profile.png";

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
      <div className="mx-auto max-w-6xl px-[7px] flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src={logoText}
            alt="PELOGAN2911"
            className="h-15 w-auto object-contain scale-[1.8] origin-left"
            priority
          />
        </Link>

        <div className="flex items-center gap-6">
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
            <button
              aria-label="Profile"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src={profileIcon}
                alt="Profile"
                width={16}
                height={16}
                className="h-4 w-4 object-contain"
              />
            </button>
            <button
              aria-label="Keranjang"
              className="ml-[5px] hover:opacity-80 transition-opacity"
            >
              <Image
                src={keranjangIcon}
                alt="Keranjang"
                width={16}
                height={16}
                className="h-4 w-4 object-contain"
              />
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
