import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import ConditionalFooter from "@/components/layout/ConditionalFooter";
import WhatsAppFAB from "@/components/layout/WhatsAppFAB";
import dynamic from "next/dynamic";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const ClickSpark = dynamic(() => import("@/components/ui/ClickSpark"));
const IntroAnimation = dynamic(() => import("@/components/IntroAnimation"));

export const metadata: Metadata = {
  title: {
    default: "Mayilon Frames — Premium Photo Frames in Vaniyambadi",
    template: "%s | Mayilon Frames",
  },
  description:
    "Premium quality photo frames crafted with care — single, collage, wall, tabletop & custom sizes. Visit us in Vaniyambadi, Tamil Nadu.",
  keywords: [
    "photo frames",
    "Vaniyambadi",
    "picture frames",
    "collage frames",
    "wall frames",
    "custom frames",
    "Mayilon Frames",
    "Tamil Nadu",
  ],
  authors: [{ name: "Mayilon Frames" }],
  openGraph: {
    title: "Mayilon Frames — Premium Photo Frames in Vaniyambadi",
    description:
      "Framing Memories, One Picture at a Time. Premium quality photo frames crafted with care.",
    url: "https://mayilonframes.in",
    siteName: "Mayilon Frames",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap"
          rel="stylesheet"
        />

        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  if (!sessionStorage.getItem('mayilon_intro_shown')) {
                    document.documentElement.classList.add('intro-pending');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />

        <style
          dangerouslySetInnerHTML={{
            __html: `
              .intro-pending body {
                overflow: hidden !important;
              }
              .intro-pending #main-site-content {
                opacity: 0 !important;
                visibility: hidden !important;
              }
            `,
          }}
        />
      </head>

      <body
        className="min-h-full flex flex-col font-sans bg-background text-foreground"
        suppressHydrationWarning
      >
        <ClickSpark color="#d4a900" size={6} count={8}>
          <IntroAnimation />

          <div
            id="main-site-content"
            className="min-h-full flex flex-col transition-opacity duration-700"
          >
            <Navbar />
            <main className="flex-1">{children}</main>
            <ConditionalFooter />
            <WhatsAppFAB />
          </div>
        </ClickSpark>

        {/* Vercel Analytics */}
        <Analytics />

        {/* Vercel Speed Insights */}
        <SpeedInsights />
      </body>
    </html>
  );
}