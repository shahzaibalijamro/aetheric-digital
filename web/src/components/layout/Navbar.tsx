"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/#process" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Testimonials", href: "/#testimonials" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 w-full ${scrolled
        ? "bg-[rgba(5,20,36,0.85)] backdrop-blur-[12px] border-b border-[var(--outline-variant)]"
        : "bg-transparent"
        }`}
    >
      <div className="max-w-[1320px] mx-auto px-[24px] md:px-[40px] h-[80px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-[8px]">
          <div className="w-[32px] h-[32px] rounded-[8px] bg-gradient-to-r from-[#2e5bff] to-[#571bc1] flex items-center justify-center">
            <span className="text-white font-[family-name:var(--font-sora)] font-bold text-[16px]">A</span>
          </div>
          <span className="font-[family-name:var(--font-sora)] font-bold text-[18px] text-[var(--on-surface)]">
            Aetheric
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-[32px]">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[14px] font-[family-name:var(--font-inter)] font-medium text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Button variant="primary" size="sm" href="/contact">
            Get Started
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-[8px]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className={`block w-[24px] h-[2px] bg-[var(--on-surface)] transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`}></span>
          <span className={`block w-[24px] h-[2px] bg-[var(--on-surface)] transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`}></span>
          <span className={`block w-[24px] h-[2px] bg-[var(--on-surface)] transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}></span>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[var(--surface-container)] border-t border-[var(--outline-variant)] px-[24px] py-[24px] flex flex-col gap-[16px]">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[16px] font-[family-name:var(--font-inter)] font-medium text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button variant="primary" size="sm" href="/contact">
            Get Started
          </Button>
        </div>
      )}
    </nav>
  );
}
