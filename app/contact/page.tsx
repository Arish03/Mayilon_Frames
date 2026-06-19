import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Visit Mayilon Frames near Sakthi Cinemas, Cutchery Road, Vaniyambadi. Call 8608806901 or send us a message. Mon-Sat 9AM-7PM.",
};

export default function ContactPage() {
  return <ContactContent />;
}
