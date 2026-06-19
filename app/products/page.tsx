import type { Metadata } from "next";
import ProductsContent from "./ProductsContent";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse our collection of premium photo frames — single, collage, wall, tabletop, and custom sizes. Enquire on WhatsApp for pricing.",
};

export default function ProductsPage() {
  return <ProductsContent />;
}
