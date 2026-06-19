"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "Mayilon Frames, Near Sakthi Cinemas, Cutchery Road, Vaniyambadi - 635751, Tirupathur, Tamil Nadu",
    href: "https://www.google.com/maps/search/?api=1&query=Mayilon+Frames+Sakthi+Cinemas+Cutchery+Road+Vaniyambadi",
    color: "from-brand-blue to-brand-navy",
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: "8608806901 / 8190012016",
    href: "tel:8608806901",
    color: "from-[#25D366] to-[#1ebe5d]",
  },
  {
    icon: Mail,
    label: "Email",
    value: "mayilonframe@gmail.com",
    href: "mailto:mayilonframe@gmail.com",
    color: "from-brand-gold to-[#b8920a]",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon - Sat: 9 AM – 7 PM\nSunday: Closed",
    href: null,
    color: "from-brand-navy to-brand-blue",
  },
];

const InstagramIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const FacebookIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const YoutubeIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);



export default function ContactContent() {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // TODO: Wire up to /api/contact when backend is ready
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSubmitting(false);
    setSubmitted(true);
    setFormState({ name: "", phone: "", message: "" });
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-16 right-16 w-32 h-32 rounded-full border-2 border-white" />
          <div className="absolute bottom-16 left-16 w-24 h-24 rounded-full border-2 border-brand-gold" />
        </div>

        <div className="container-wide relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-4">
              Get in Touch
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
              Contact{" "}
              <span className="text-brand-blue">Us</span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed">
              We&apos;d love to hear from you. Visit our store, call us, or drop
              a message below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 md:py-28 bg-brand-cream">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left — Contact Info */}
            <div>
              <ScrollReveal>
                <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-3">
                  Reach Out
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-10">
                  We&apos;re Here{" "}
                  <span className="text-gradient">for You</span>
                </h2>
              </ScrollReveal>

              <div className="space-y-5">
                {contactInfo.map((item, i) => (
                  <ScrollReveal key={item.label} delay={i * 0.1}>
                    <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-brand-blue/5 hover:shadow-md transition-shadow">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 shadow-md`}
                      >
                        <item.icon size={22} className="text-white" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/40 mb-1">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-brand-charcoal font-medium hover:text-brand-blue transition-colors whitespace-pre-line"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-brand-charcoal font-medium whitespace-pre-line">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <ScrollReveal delay={0.4}>
                <a
                  href="https://wa.me/918608860901"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-center gap-3 px-7 py-4 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#1ebe5d] transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <MessageCircle size={22} />
                  Chat on WhatsApp — It&apos;s Faster!
                </a>
              </ScrollReveal>

              {/* Social Media Links */}
              <ScrollReveal delay={0.5}>
                <div className="mt-8 pt-8 border-t border-brand-charcoal/10 flex flex-col items-center lg:items-start text-center lg:text-left w-full">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/40 mb-4">
                    Follow Us On
                  </p>
                  <div className="flex items-center gap-4">
                    <a
                      href="https://www.instagram.com/mayilonframes_official/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-brand-navy hover:bg-brand-gold hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md border border-brand-blue/10"
                      aria-label="Instagram"
                    >
                      <InstagramIcon size={24} />
                    </a>
                    <a
                      href="https://www.facebook.com/mayilonframes.official/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-brand-navy hover:bg-brand-blue hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md border border-brand-blue/10"
                      aria-label="Facebook"
                    >
                      <FacebookIcon size={24} />
                    </a>
                    <a
                      href="https://www.youtube.com/@mayilonframes"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-brand-navy hover:bg-[#FF0000] hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md border border-brand-blue/10"
                      aria-label="YouTube"
                    >
                      <YoutubeIcon size={24} />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right — Contact Form */}
            <ScrollReveal delay={0.2}>
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-xl border border-brand-blue/5">
                <h3 className="text-2xl font-bold text-brand-navy mb-2">
                  Send Us a Message
                </h3>
                <p className="text-brand-charcoal/60 text-sm mb-8">
                  Fill in the form below and we&apos;ll get back to you as soon as
                  possible.
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                      <CheckCircle2 size={32} className="text-green-600" />
                    </div>
                    <h4 className="text-xl font-bold text-brand-navy mb-2">
                      Message Sent!
                    </h4>
                    <p className="text-brand-charcoal/60 mb-6">
                      Thank you for reaching out. We&apos;ll get back to you
                      shortly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-brand-blue font-semibold hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-brand-charcoal mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-brand-charcoal/10 bg-brand-cream/50 focus:bg-white focus:border-brand-blue text-brand-charcoal placeholder:text-brand-charcoal/30 transition-all outline-none"
                        placeholder="Enter your name"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-brand-charcoal mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-brand-charcoal/10 bg-brand-cream/50 focus:bg-white focus:border-brand-blue text-brand-charcoal placeholder:text-brand-charcoal/30 transition-all outline-none"
                        placeholder="Enter your phone number"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-brand-charcoal mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({ ...formState, message: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-brand-charcoal/10 bg-brand-cream/50 focus:bg-white focus:border-brand-blue text-brand-charcoal placeholder:text-brand-charcoal/30 transition-all outline-none resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-blue text-white font-semibold rounded-xl hover:bg-brand-navy transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="bg-white">
        <ScrollReveal>
          <div className="container-wide py-12">
            <h3 className="text-2xl font-bold text-brand-navy mb-6 text-center">
              Find Us on the Map
            </h3>
          </div>
        </ScrollReveal>
        <div className="w-full h-[400px] md:h-[500px]">
          <iframe
            title="Mayilon Frames Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.123!2d78.62!3d12.69!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCutchery+Road,+Vaniyambadi,+Tamil+Nadu+635751!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </section>
    </>
  );
}
