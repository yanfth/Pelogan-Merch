"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import keranjangIcon from "./Assets/png/Keranjang.png";
import logoText from "./Assets/png/LogoText.png";
import menuIcon from "./Assets/png/Menu.png";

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
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pelogan_merch_cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCartCount(parsed.length);
      }
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }

    const handleCountUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<number>;
      if (typeof customEvent.detail === "number") {
        setCartCount(customEvent.detail);
      }
    };
    window.addEventListener("cart-count-updated", handleCountUpdate);
    return () =>
      window.removeEventListener("cart-count-updated", handleCountUpdate);
  }, []);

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
              aria-label="Keranjang"
              onClick={() => window.dispatchEvent(new Event("open-merch-cart"))}
              className="relative ml-[5px] hover:opacity-80 transition-opacity"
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
              className="md:hidden ml-1 p-1 hover:opacity-80 transition-opacity"
            >
              <Image
                src={menuIcon}
                alt="Menu"
                width={20}
                height={20}
                className="h-5 w-5 object-contain"
              />
            </button>
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-1 hover:opacity-80 transition-opacity"
          >
            <Image
              src={menuIcon}
              alt="Menu"
              width={22}
              height={22}
              className="h-5 w-5 object-contain"
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden absolute left-0 right-0 top-full bg-black/80 backdrop-blur-md border-t border-zinc-800 px-6 py-4 flex flex-col items-end text-right gap-3 font-mono text-[11px] uppercase tracking-wider text-zinc-300 shadow-lg">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`hover:text-white ${
                  isActive ? "text-white font-bold underline underline-offset-4" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="w-full pt-3 mt-1 border-t border-zinc-800 flex items-center justify-end gap-5">
            <button
              type="button"
              aria-label="Keranjang"
              onClick={() => {
                setMenuOpen(false);
                window.dispatchEvent(new Event("open-merch-cart"));
              }}
              className="relative hover:opacity-80 transition-opacity"
            >
              <Image
                src={keranjangIcon}
                alt="Keranjang"
                width={18}
                height={18}
                className="h-4 w-4 object-contain"
              />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
