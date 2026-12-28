import type { Metadata } from "next";
import { Journal } from "@/components/Journal";
import { StickerDivider } from "@/components/StickerDivider";

export const metadata: Metadata = {
  title: "Journal",
  description: "Galeri, catatan perjalanan, dan berita terbaru The Panturas.",
};

export default function JournalPage() {
  return (
    <>
      <Journal full />
      <StickerDivider />
    </>
  );
}
