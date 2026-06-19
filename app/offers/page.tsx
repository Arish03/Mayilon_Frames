import type { Metadata } from "next";
import OffersContent from "./OffersContent";

export const metadata: Metadata = {
  title: "Special Offers & Discounts | Mayilon Frames",
  description:
    "Explore active special deals, combo discounts, and exclusive offers on premium photo frames at Mayilon Frames in Vaniyambadi.",
};

export default function OffersPage() {
  return <OffersContent />;
}
