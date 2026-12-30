import { About } from "@/components/About";
import { Hero } from "@/components/Hero";
import { Merch } from "@/components/Merch";
import { Music } from "@/components/Music";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SocialFeed } from "@/components/SocialFeed";
import { StickerDivider } from "@/components/StickerDivider";
import { Ticker } from "@/components/Ticker";
import { Tour } from "@/components/Tour";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <ScrollReveal direction="left">
        <About />
      </ScrollReveal>
      <StickerDivider />
      <ScrollReveal direction="right">
        <Music />
      </ScrollReveal>
      <StickerDivider />
      <ScrollReveal direction="right">
        <Tour />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <Merch />
      </ScrollReveal>
      <Ticker />
      <ScrollReveal direction="left">
        <SocialFeed />
      </ScrollReveal>
      <StickerDivider />
    </div>
  );
}
