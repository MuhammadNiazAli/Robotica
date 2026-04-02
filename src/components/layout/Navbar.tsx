"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Zap } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/showcase", label: "Showcase" },
  { href: "/technology", label: "Technology" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Intel" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-void/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,212,255,0.05)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-9 h-9">
                <div className="absolute inset-0 bg-accent/20 rounded-sm rotate-45 group-hover:bg-accent/30 transition-colors" />
                <div className="absolute inset-1 bg-accent/10 rounded-sm rotate-45 group-hover:rotate-[60deg] transition-transform duration-500" />
                <Zap
                  size={16}
                  className="absolute inset-0 m-auto text-accent"
                />
              </div>
              <div>
                <span className="font-heading text-lg font-800 tracking-[0.2em] text-white block leading-none">
                  ROBOTICA
                </span>
                <span className="font-mono text-[9px] text-accent/60 tracking-[0.3em] uppercase block">
                  Physical Systems
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${pathname === link.href ? "active" : ""}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:block">
              <Link href="/contact" className="btn-primary">
                <span>Get Demo</span>
              </Link>
            </div>

            {/* Mobile burger */}
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden text-chrome hover:text-accent transition-colors p-2"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-500 ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-void/80 backdrop-blur-sm transition-opacity duration-500 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-[320px] bg-abyss border-l border-accent/15 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-accent/10">
            <span className="font-heading text-sm tracking-[0.2em] text-accent uppercase">
              Navigation
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-chrome-dim hover:text-accent transition-colors p-1"
            >
              <X size={20} />
            </button>
          </div>

          {/* Scan line deco */}
          <div className="h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent animate-pulse-glow" />

          {/* Links */}
          <nav className="p-6 flex flex-col gap-2">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-4 p-4 rounded-sm transition-all duration-300 group ${
                  pathname === link.href
                    ? "bg-accent/10 border border-accent/25"
                    : "border border-transparent hover:bg-steel/50 hover:border-accent/10"
                }`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    pathname === link.href
                      ? "bg-accent"
                      : "bg-chrome/30 group-hover:bg-accent"
                  }`}
                />
                <span
                  className={`font-heading text-xs tracking-[0.2em] uppercase transition-colors ${
                    pathname === link.href
                      ? "text-accent"
                      : "text-chrome-dim group-hover:text-chrome"
                  }`}
                >
                  {link.label}
                </span>
                <span className="ml-auto font-mono text-[10px] text-accent/30">
                  0{i + 1}
                </span>
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="px-6 pb-6">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <span>Request Demo</span>
            </Link>
          </div>

          {/* Bottom decoration */}
          <div className="absolute bottom-8 left-6 right-6">
            <div className="h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent mb-4" />
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-chrome/20 tracking-widest">
                ROBOTICA v2.5
              </span>
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-1 h-1 rounded-full bg-accent/40 animate-pulse"
                    style={{ animationDelay: `${i * 300}ms` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
