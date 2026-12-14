import type { Metadata } from "next";
import { Music } from "@/components/Music";
import { MusicVideo } from "@/components/MusicVideo";
import { StickerDivider } from "@/components/StickerDivider";

export const metadata: Metadata = {
  title: "Music",
  description:
    "Diskografi, rilisan album, EP, dan video musik resmi The Panturas.",
};

export default function MusicPage() {
  return (
    <>
      <Music full />
      <StickerDivider />
      <MusicVideo />
      <StickerDivider />
    </>
  );
}
