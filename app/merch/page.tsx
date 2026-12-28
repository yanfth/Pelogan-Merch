import { Merch } from "@/components/Merch";
import { StickerDivider } from "@/components/StickerDivider";

export const metadata = {
  title: "Merch",
};

export default function MerchPage() {
  return (
    <>
      <Merch full />
      <StickerDivider />
    </>
  );
}
