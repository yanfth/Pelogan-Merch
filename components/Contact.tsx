import { PillButton } from "@/components/PillButton";

const contactItems = [
  {
    label: "Pelogan Press Kit",
    value: "Download Here",
    href: "#",
    external: false,
  },
  {
    label: "Telephone",
    value: "+62 857-2247-6113",
    href: "tel:+6285722476113",
    external: false,
  },
  {
    label: "Whatsapp",
    value: "+62 857-2247-6113",
    href: "https://wa.me/6285722476113",
    external: true,
  },
  {
    label: "E-Mail",
    value: "thepanturas@gmail.com",
    href: "mailto:thepanturas@gmail.com",
    external: false,
  },
  {
    label: "Address",
    value: "Gresik, Jawatimur Indonesia",
    href: null,
    external: false,
  },
];

export function Contact() {
  return (
    <section className="py-16 px-6">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-1">
            GET IN TOUCH
          </p>
          <h1 className="text-2xl md:text-3xl font-black uppercase">
            Contact &amp; Press Kit
          </h1>
          <p className="font-mono text-xs text-zinc-500 mt-2 max-w-md mx-auto">
            Hubungi manajemen kami untuk kebutuhan booking panggung, kerja sama
            media, atau unduh press kit resmi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-zinc-200 py-8 font-mono">
          {contactItems.map((item) => (
            <div
              key={item.label}
              className="p-5 border border-zinc-200 bg-zinc-50/50 space-y-1.5"
            >
              <p className="text-[10px] uppercase tracking-widest text-zinc-400">
                {item.label}
              </p>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="block text-sm font-bold text-zinc-900 hover:underline"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-sm font-bold text-zinc-900">{item.value}</p>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <PillButton href="/">Back to Home</PillButton>
        </div>
      </div>
    </section>
  );
}
