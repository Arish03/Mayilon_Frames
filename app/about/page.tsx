import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Mayilon Frames — your trusted local photo frame shop in Vaniyambadi. Quality, variety, and honest service since day one.",
};

export default function AboutPage() {
  return <AboutContent />;
}
