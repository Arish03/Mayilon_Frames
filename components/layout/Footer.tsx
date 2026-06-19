"use client";

import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

/* Brand SVG icons (lucide-react doesn't include brand icons) */
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const shopLinks = [
  { href: "/products#single", label: "Single Photo Frames" },
  { href: "/products#collage", label: "Collage Frames" },
  { href: "/products#wall", label: "Wall Frames" },
  { href: "/products#tabletop", label: "Tabletop Frames" },
  { href: "/products#custom", label: "Custom Size Frames" },
];

const navLinks = [
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative bg-brand-navy text-white overflow-hidden">
      {/* ── Promise Banner ────────────────── */}
      <div className="relative bg-gradient-to-r from-brand-navy via-[#1e2d52] to-brand-navy">
        <div className="container-wide py-12 md:py-16">
          <div className="relative max-w-2xl">
            <p className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-3">
              Our Promise
            </p>
            <h3 className="text-2xl md:text-3xl font-bold leading-snug text-white">
              If you&apos;re not 100% happy with your frame for any reason, let
              us know and we&apos;ll make it right.
            </h3>
          </div>

          {/* Quality Guarantee Badge */}
          <div className="absolute top-6 right-6 md:top-8 md:right-12 -rotate-12 select-none pointer-events-none">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-brand-gold flex flex-col items-center justify-center text-center bg-brand-navy/80 backdrop-blur-sm shadow-xl">
              <span className="text-brand-gold text-[10px] md:text-xs font-bold uppercase tracking-wider leading-tight">
                Quality
              </span>
              <span className="text-white text-sm md:text-base font-extrabold leading-tight">
                Guarantee
              </span>
              <div className="w-8 h-0.5 bg-brand-gold mt-1 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Footer ──────────────────── */}
      <div className="container-wide py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* TODO: Replace with <Image src="/images/logo-wordmark.png" /> when logo files are provided */}
            <div className="mb-4">
              <span className="text-xl font-bold tracking-tight">
                <span className="text-white">MAYILON</span>{" "}
                <span className="text-brand-blue">FRAMES</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Framing Memories, One Picture at a Time. Premium quality photo
              frames crafted with care in Vaniyambadi.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/mayilonframes_official/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-blue transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/mayilonframes.official/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-blue transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.youtube.com/@mayilonframes"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-blue transition-colors"
                aria-label="YouTube"
              >
                <YoutubeIcon />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-gold mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-gold mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-gold mb-4">
              Visit Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-white/60 text-sm">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-blue" />
                <span>
                  Mayilon Frames,
                  <br />
                  Near Sakthi Cinemas, Cutchery Road,
                  <br />
                  Vaniyambadi - 635751,
                  <br />
                  Tirupattur, Tamil Nadu
                </span>
              </li>
              <li>
                <a
                  href="mailto:mayilonframe@gmail.com"
                  className="flex items-center gap-2.5 text-white/60 text-sm hover:text-white transition-colors"
                >
                  <Mail size={16} className="shrink-0 text-brand-blue" />
                  mayilonframe@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ───────────────────── */}
      <div className="border-t border-white/10">
        <div className="container-wide py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>&copy; 2026 Mayilon Frames. All Rights Reserved.</p>
          <p className="italic">&ldquo;By Arish ❤️🧑🏻‍💻 &rdquo;</p>
        </div>
      </div>
    </footer>
  );
}
