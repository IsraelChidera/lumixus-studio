"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo-white.png";
import { FaBarsStaggered, FaFacebook, FaInstagram, FaXmark } from "react-icons/fa6";
import { MdArrowOutward } from "react-icons/md";
import { BOOKING_URL, PAGELENS_URL } from "@/app/lib/site";

const navLinks = [
  { label: "What we do", href: "/#system" },
  { label: "Offers", href: "/#offers" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/#contact" },
  { label: "Journal", href: "/resources" }
];

// The mobile menu stays mounted and slides with CSS transitions, so the
// navbar needs no animation library. Its links opt out of prefetching:
// mounted but off screen, they'd otherwise make Next.js prefetch every page
// on load.
const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const close = () => setMobileOpen(false);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />

      <div className="fixed top-4 sm:top-5 left-0 right-0 z-50 flex justify-center px-4">
        <nav
          className={`w-full max-w-[1100px] flex items-center justify-between gap-4 rounded-full border transition-all duration-300 ${
            scrolled
              ? "bg-ink/90 border-white/10 shadow-xl shadow-black/30 backdrop-blur-xl py-2 pl-5 pr-2"
              : "bg-ink/90 border-white/[0.07] backdrop-blur-md py-2.5 pl-6 pr-2.5"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image src={logo} alt="Lumixus Studio" className="h-4 w-auto" priority />
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[13px] font-medium text-white/55 hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-5">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener"
            className="font-mono text-[12px] text-white/75 hover:text-white transition-colors"
          >
            <span className="text-white/40">[</span> Book a call <span className="text-white/40">]</span>
          </a>
          <a
            href={PAGELENS_URL}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-1 rounded-full bg-fog hover:bg-white text-ink font-mono text-[12px] px-4 py-2.5 transition-colors"
          >
            <span className="text-ink/40">[</span>
            <span className="px-1">Free lead audit</span>
            <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
              →
            </span>
            <span className="text-ink/40">]</span>
          </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-full text-white active:scale-90 transition-transform"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <FaBarsStaggered className="w-4 h-4" />
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={close}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        className={`fixed top-0 right-0 bottom-0 z-[61] w-full sm:max-w-sm bg-ink flex flex-col shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen ? "translate-x-0" : "translate-x-full invisible"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="flex items-center justify-between px-6 pt-6 pb-5 border-b border-white/[0.07]">
          <Link href="/" onClick={close} prefetch={false}>
            <Image src={logo} alt="Lumixus Studio" className="h-6 w-auto" />
          </Link>
          <button
            onClick={close}
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-colors"
            aria-label="Close menu"
          >
            <FaXmark className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-6">
          <ul>
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                className={`transition-all duration-500 ${mobileOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
                style={{ transitionDelay: mobileOpen ? `${80 + i * 55}ms` : "0ms" }}
              >
                <Link
                  href={link.href}
                  onClick={close}
                  prefetch={false}
                  className="group flex items-center justify-between py-5 border-b border-white/[0.07]"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-white/35">0{i + 1}</span>
                    <span className="text-fog/90 group-hover:text-white font-bold tracking-[-0.03em] transition-colors" style={{ fontSize: "clamp(26px, 6vw, 32px)" }}>
                      {link.label}
                    </span>
                  </span>
                  <span className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-200">
                    <MdArrowOutward className="text-white/50 text-sm group-hover:text-white transition-colors" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <a
              href={PAGELENS_URL}
              target="_blank"
              rel="noopener"
              onClick={close}
              className="w-full flex items-center justify-center gap-2 bg-fog hover:bg-white text-ink font-semibold py-4 rounded-full text-base transition-colors"
            >
              Free lead audit
              <MdArrowOutward />
            </a>
            <p className="mt-3 text-center text-[13px] text-white/45">Free for everyone. No sign-up.</p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener"
              onClick={close}
              className="mt-6 w-full flex items-center justify-center gap-2 border border-white/15 hover:border-white/35 text-fog hover:text-white font-semibold py-4 rounded-full text-base transition-colors"
            >
              Book a 30-minute call
              <MdArrowOutward />
            </a>
          </div>
        </nav>

        <div className="px-6 pb-8 pt-5 border-t border-white/[0.07]">
          <p className="font-mono text-[11px] text-white/45 tracking-[0.12em] uppercase mb-5">
            Get seen. Get leads. Get paid.
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="https://www.instagram.com/lumixus.studio/"
              aria-label="Lumixus Studio on Instagram"
              className="p-2.5 rounded-full border border-white/15 text-white/40 hover:text-white hover:border-white/30 transition-colors"
            >
              <FaInstagram className="w-4 h-4" />
            </Link>
            <Link
              href="https://www.facebook.com/profile.php?id=61563258786419"
              aria-label="Lumixus Studio on Facebook"
              className="p-2.5 rounded-full border border-white/15 text-white/40 hover:text-white hover:border-white/30 transition-colors"
            >
              <FaFacebook className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
