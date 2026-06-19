import dynamic from "next/dynamic";
import { Suspense } from "react";

const HeroSection = dynamic(() => import("@/components/hero/HeroSection"), {
  loading: () => (
    <div className="w-full h-screen bg-[#1a2340] flex items-center justify-center">
      <div className="text-white/30 text-sm tracking-widest uppercase animate-pulse">
        Loading...
      </div>
    </div>
  ),
});

const FeaturesSection = dynamic(() => import("@/components/home/FeaturesSection"));
const StatsSection = dynamic(() => import("@/components/home/StatsSection"));
const ProductsPreview = dynamic(() => import("@/components/home/ProductsPreview"));
const TestimonialsSection = dynamic(() => import("@/components/home/TestimonialsSection"));
const FAQSection = dynamic(() => import("@/components/home/FAQSection"));

export default function Home() {
  return (
    <>
      <Suspense fallback={<div className="w-full h-screen bg-[#1a2340] animate-pulse" />}>
        <HeroSection />
      </Suspense>
      <Suspense fallback={<div className="w-full h-[400px] bg-[#1a2340]/5 animate-pulse" />}>
        <FeaturesSection />
      </Suspense>
      <Suspense fallback={<div className="w-full h-[300px] bg-[#d4a900]/5 animate-pulse" />}>
        <StatsSection />
      </Suspense>
      <Suspense fallback={<div className="w-full h-[600px] bg-[#1a2340]/5 animate-pulse" />}>
        <ProductsPreview />
      </Suspense>
      <Suspense fallback={<div className="w-full h-[400px] bg-[#1a2340] animate-pulse" />}>
        <TestimonialsSection />
      </Suspense>
      <Suspense fallback={<div className="w-full h-[400px] bg-white animate-pulse" />}>
        <FAQSection />
      </Suspense>
    </>
  );
}
