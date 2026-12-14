import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { StickerDivider } from "@/components/StickerDivider";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Informasi kontak, booking, manajemen, dan press kit Pelogan / The Panturas.",
};

export default function ContactPage() {
  return (
    <>
      <Contact />
      <StickerDivider />
    </>
  );
}
