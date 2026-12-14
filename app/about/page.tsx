import type { Metadata } from "next";
import { About } from "@/components/About";
import { StickerDivider } from "@/components/StickerDivider";

export const metadata: Metadata = {
  title: "About",
  description: "Profil, sejarah, dan personel band The Panturas.",
};

export default function AboutPage() {
  return (
    <>
      <About full />
      <StickerDivider />
    </>
  );
}
