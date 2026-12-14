import { About } from "@/components/About";
import { Hero } from "@/components/Hero";
import { Journal } from "@/components/Journal";
import { Merch } from "@/components/Merch";
import { Music } from "@/components/Music";
import { MusicVideo } from "@/components/MusicVideo";
import { SocialFeed } from "@/components/SocialFeed";
import { StickerDivider } from "@/components/StickerDivider";
import { TarucingCakra } from "@/components/TarucingCakra";
import { Ticker } from "@/components/Ticker";
import { Tour } from "@/components/Tour";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <StickerDivider />
      <Music />
      <StickerDivider />
      <Journal />
      <MusicVideo />
      <Tour />
      <Merch />
      <Ticker />
      <TarucingCakra />
      <SocialFeed />
      <StickerDivider />
    </>
  );
}
