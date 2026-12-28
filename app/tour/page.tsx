import type { Metadata } from "next";
import { StickerDivider } from "@/components/StickerDivider";
import { Tour } from "@/components/Tour";

export const metadata: Metadata = {
  title: "Tour",
  description: "Jadwal tur dan penampilan langsung terdekat The Panturas.",
};

export default function TourPage() {
  return (
    <>
      <Tour full />
      <StickerDivider />
    </>
  );
}
