import Link from "next/link";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-black text-white pt-16 pb-10 px-6 font-mono"
    >
      <div className="mx-auto max-w-6xl">
        {/* Bagian Atas: Logo Tengah, Deskripsi & Ikon Sosial Media */}
        <div className="flex flex-col items-center text-center mb-14">
          {/* Logo Script/Retro The Panturas (Ganti dengan <Image src="/logo-panturas.png" ... /> jika aset sudah ada) */}
          <div className="mb-5">
            <span className="font-sans text-3xl md:text-4xl font-black italic tracking-tighter text-white">
              <span className="block text-[10px] not-italic tracking-widest mb-[-10px] mr-14">
                the
              </span>
              Panturas
            </span>
          </div>

          <p className="text-xs leading-relaxed text-zinc-200 max-w-md mb-7">
            This is our official website which contains everything about the
            Pelogan.
            <br />
            Especially for all of you!
          </p>

          {/* Ikon Sosial Media (YouTube, Instagram, Twitter) */}
          <div className="flex items-center gap-6 text-white">
            {/* YouTube */}
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="hover:text-zinc-400 transition"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="hover:text-zinc-400 transition"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            {/* Twitter */}
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="hover:text-zinc-400 transition"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bagian Tengah: 5 Kolom Kontak & Press Kit */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 py-8 text-xs">
          {/* 1. Press Kit */}
          <div className="flex items-start gap-3.5">
            <svg
              className="w-6 h-6 text-white shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3.6 9h16.8M3.6 15h16.8M11.5 3a17 17 0 000 18M12.5 3a17 17 0 010 18" />
            </svg>
            <div>
              <p className="text-[10px] text-zinc-400">Pelogan Press Kit</p>
              <a href="#" className="font-bold text-white hover:underline">
                Download Here
              </a>
            </div>
          </div>

          {/* 2. Telephone */}
          <div className="flex items-start gap-3.5">
            <svg
              className="w-6 h-6 text-white shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
              />
            </svg>
            <div>
              <p className="text-[10px] text-zinc-400">Telephone</p>
              <a
                href="tel:+6285722476113"
                className="font-bold text-white hover:underline"
              >
                +62 857-2247-6113
              </a>
            </div>
          </div>

          {/* 3. Whatsapp */}
          <div className="flex items-start gap-3.5">
            <svg
              className="w-6 h-6 text-white shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z"
              />
            </svg>
            <div>
              <p className="text-[10px] text-zinc-400">Whatsapp</p>
              <a
                href="https://wa.me/6285722476113"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-white hover:underline"
              >
                +62 857-2247-6113
              </a>
            </div>
          </div>

          {/* 4. E-Mail */}
          <div className="flex items-start gap-3.5">
            <svg
              className="w-6 h-6 text-white shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
              />
            </svg>
            <div>
              <p className="text-[10px] text-zinc-400">E-Mail</p>
              <a
                href="mailto:thepanturas@gmail.com"
                className="font-bold text-white hover:underline"
              >
                thepanturas@gmail.com
              </a>
            </div>
          </div>

          {/* 5. Address */}
          <div className="flex items-start gap-3.5">
            <svg
              className="w-6 h-6 text-white shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
              />
            </svg>
            <div>
              <p className="text-[10px] text-zinc-400">Address</p>
              <p className="font-bold text-white">
                Gresik, Jawatimur Indonesia
              </p>
            </div>
          </div>
        </div>

        {/* Bagian Bawah: Navigasi Footer & Copyright */}
        <div className="pt-10 mt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px]">
          <nav className="flex flex-wrap justify-center md:justify-start gap-6">
            <Link href="/" className="text-zinc-500 hover:text-white transition">
              Home
            </Link>
            <Link
              href="/about"
              className="text-white hover:text-zinc-300 transition"
            >
              Profile
            </Link>
            <Link
              href="/music"
              className="text-white hover:text-zinc-300 transition"
            >
              Album & Song
            </Link>
            <Link
              href="/tour"
              className="text-white hover:text-zinc-300 transition"
            >
              Show Date
            </Link>
            <Link
              href="/merch"
              className="text-white hover:text-zinc-300 transition"
            >
              Store
            </Link>
            <Link
              href="/journal"
              className="text-white hover:text-zinc-300 transition"
            >
              News
            </Link>
            <Link
              href="/journal"
              className="text-white hover:text-zinc-300 transition"
            >
              Gallery
            </Link>
          </nav>

          <p className="text-zinc-300 text-center md:text-right">
            © Pelogan 2026, All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
