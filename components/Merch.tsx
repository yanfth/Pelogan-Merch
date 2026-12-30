"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import petrukVakansiImg from "./Assets/Catalog/Petruk Vakansi.png";
import rampakSelancarImg from "./Assets/Catalog/Rampak Selancar.png";

// Ganti dengan nomor WhatsApp toko Anda (format internasional tanpa +, contoh: 6281234567890)
const WHATSAPP_NUMBER = "6285808806108";
const CART_STORAGE_KEY = "pelogan_merch_cart";

interface Product {
  id: number;
  name: string;
  price: number;
  priceLabel: string;
  category: string;
  sizes: string[];
  desc: string;
  image?: StaticImageData;
}

interface CartItem {
  product: Product;
  size: string;
  qty: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "Petruk Vakansi by Pelogan2911",
    price: 250000,
    priceLabel: "Rp 120.000",
    category: "Apparel",
    sizes: ["S", "M", "L", "XL"],
    desc: "Bahan katun combed 24s dengan sablon plastisol berkualitas tinggi. Nyaman dipakai harian maupun saat nonton konser.",
    image: petrukVakansiImg,
  },
  {
    id: 2,
    name: "Rampak Selancar by Pelogan2911",
    price: 275000,
    priceLabel: "Rp 120.000",
    category: "Apparel",
    sizes: ["S", "M", "L", "XL"],
    desc: "Kaos lengan pendek edisi rilisan Galura Tropikalia berbahan katun 20s heavyweight dengan grafis eksklusif.",
    image: rampakSelancarImg,
  },
];

function formatRupiah(amount: number) {
  return "Rp " + amount.toLocaleString("id-ID");
}

function buildWhatsAppUrl(items: CartItem[]) {
  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.name}\n   Harga: ${item.product.priceLabel} | Ukuran: ${item.size} | Jumlah: ${item.qty} | Subtotal: ${formatRupiah(
        item.product.price * item.qty,
      )}`,
  );
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0,
  );

  const message = [
    "Halo Admin Pelogan Official Store! Saya ingin memesan merchandise berikut:",
    "",
    ...lines,
    "",
    `Total Pembayaran: ${formatRupiah(total)}`,
    "",
    "Nama Penerima:",
    "Alamat Lengkap:",
    "No. HP:",
    "",
    "Terima kasih!",
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function Merch({ full = false }: { full?: boolean }) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [qty, setQty] = useState<number>(1);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const isLoadedRef = useRef(false);

  // Muat isi keranjang dari localStorage saat pertama kali dibuka
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        setCart(JSON.parse(saved));
      }
    } catch {
      // Abaikan jika localStorage tidak tersedia
    } finally {
      isLoadedRef.current = true;
    }
  }, []);

  // Simpan setiap perubahan keranjang ke localStorage & beritahu Navbar
  useEffect(() => {
    if (!isLoadedRef.current) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Abaikan jika kuota storage penuh
    }
    window.dispatchEvent(
      new CustomEvent("cart-count-updated", { detail: cart.length }),
    );
  }, [cart]);

  // Dengarkan event dari icon keranjang di Navbar
  useEffect(() => {
    const handleOpenCart = () => setCartOpen(true);
    window.addEventListener("open-merch-cart", handleOpenCart);
    return () => window.removeEventListener("open-merch-cart", handleOpenCart);
  }, []);

  const totalItems = cart.length;
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0,
  );

  const openDetail = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0]);
    setQty(1);
  };

  const addToCart = () => {
    if (!selectedProduct) return;
    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item.product.id === selectedProduct.id && item.size === selectedSize,
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === selectedProduct.id && item.size === selectedSize
            ? { ...item, qty: item.qty + qty }
            : item,
        );
      }
      return [...prev, { product: selectedProduct, size: selectedSize, qty }];
    });
    setSelectedProduct(null);
    setCartOpen(true);
  };

  const checkoutDirect = () => {
    if (!selectedProduct) return;
    const url = buildWhatsAppUrl([
      { product: selectedProduct, size: selectedSize, qty },
    ]);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const updateCartQty = (id: number, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  return (
    <section id="merch" className="py-16 px-6 border-t border-zinc-100">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-1">
            OFFICIAL STORE
          </p>
          {full ? (
            <h1 className="text-2xl font-black">
              Pelogan Official Merchendise
            </h1>
          ) : (
            <h2 className="text-2xl font-black">
              Pelogan Official Merchendise
            </h2>
          )}
        </div>

        {/* Grid Katalog Produk (2 Card Square di Tengah) */}
        <div className="mx-auto max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-6">
          {products.slice(0, 2).map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => openDetail(product)}
              className="group text-left border border-zinc-200 bg-white hover:border-black transition-colors flex flex-col aspect-square"
            >
              <div className="flex-5 w-full bg-zinc-50 border-b border-zinc-200 flex items-center justify-center p-1.5 overflow-hidden">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <span className="font-mono text-[11px] text-zinc-400 text-center">
                    [ Foto: {product.name} ]
                  </span>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    {product.category}
                  </span>
                  <h3 className="text-sm font-bold leading-snug mt-0.5 group-hover:underline">
                    {product.name}
                  </h3>
                </div>
                <div className="pt-2 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-zinc-900">
                    {product.priceLabel}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 group-hover:text-black">
                    Detail →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal Detail Produk */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white text-zinc-900 max-w-lg w-full border border-zinc-200 p-6 space-y-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                  {selectedProduct.category}
                </p>
                <h3 className="text-lg font-black leading-snug">
                  {selectedProduct.name}
                </h3>
                <p className="font-mono text-sm font-bold mt-1">
                  {selectedProduct.priceLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="font-mono text-xs border border-zinc-300 px-2 py-1 hover:border-black"
              >
                ✕
              </button>
            </div>

            <div className="aspect-video w-full bg-zinc-50 border border-zinc-200 flex items-center justify-center p-1.5 overflow-hidden">
              {selectedProduct.image ? (
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-contain"
                />
              ) : (
                <span className="font-mono text-xs text-zinc-400 text-center">
                  [ Foto Produk: {selectedProduct.name} ]
                </span>
              )}
            </div>

            <p className="font-mono text-xs text-zinc-600 leading-relaxed">
              {selectedProduct.desc}
            </p>

            {/* Pilihan Ukuran */}
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Pilih Ukuran
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedProduct.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1 font-mono text-xs border transition-colors ${
                      selectedSize === size
                        ? "bg-black text-white border-black"
                        : "border-zinc-300 text-zinc-700 hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Jumlah */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Jumlah:
              </span>
              <div className="flex items-center border border-zinc-300">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-1 font-mono text-xs hover:bg-zinc-100"
                >
                  -
                </button>
                <span className="px-3 py-1 font-mono text-xs">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-3 py-1 font-mono text-xs hover:bg-zinc-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Tombol Aksi */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={addToCart}
                className="border border-black px-4 py-2.5 font-mono text-xs uppercase tracking-wider hover:bg-zinc-100 transition-colors"
              >
                + Tambah ke Keranjang
              </button>
              <button
                type="button"
                onClick={checkoutDirect}
                className="bg-black text-white px-4 py-2.5 font-mono text-xs uppercase tracking-wider hover:bg-zinc-800 transition-colors"
              >
                Checkout Langsung (WA)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Keranjang */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="bg-white text-zinc-900 max-w-md w-full border border-zinc-200 p-6 space-y-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider">
                Keranjang Belanja ({totalItems})
              </h3>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="font-mono text-xs border border-zinc-300 px-2 py-1 hover:border-black"
              >
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="font-mono text-xs text-zinc-500 py-8 text-center">
                Keranjang masih kosong. Pilih produk dari katalog terlebih
                dahulu.
              </p>
            ) : (
              <>
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="flex items-center justify-between gap-3 border-b border-zinc-100 pb-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold truncate">
                          {item.product.name}
                        </p>
                        <p className="font-mono text-[11px] text-zinc-500">
                          Ukuran: {item.size} • {item.product.priceLabel}
                        </p>
                      </div>
                      <div className="flex items-center border border-zinc-300 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(item.product.id, item.size, -1)
                          }
                          className="px-2 py-0.5 font-mono text-xs hover:bg-zinc-100"
                        >
                          -
                        </button>
                        <span className="px-2 py-0.5 font-mono text-xs">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(item.product.id, item.size, 1)
                          }
                          className="px-2 py-0.5 font-mono text-xs hover:bg-zinc-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-zinc-200 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase text-zinc-500">
                    Total
                  </span>
                  <span className="font-mono text-sm font-bold">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>

                <a
                  href={buildWhatsAppUrl(cart)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-black text-white px-4 py-3 font-mono text-xs uppercase tracking-wider hover:bg-zinc-800 transition-colors"
                >
                  Checkout via WhatsApp
                </a>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
