import type { Metadata } from "next";
import { Merch } from "@/components/Merch";
import { StickerDivider } from "@/components/StickerDivider";

export const metadata: Metadata = {
  title: "Merch",
  description: "Toko resmi dan merchandise eksklusif The Panturas.",
};

export default function MerchPage() {
  return (
    <>
      <Merch full />
      <StickerDivider />
    </>
  );
}
