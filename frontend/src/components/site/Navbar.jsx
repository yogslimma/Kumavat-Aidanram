import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Manifesto", href: "#manifesto" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        data-testid="site-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-500 ${
          scrolled ? "bg-[#f3f2ee]/85 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-12 py-5">
          <a href="#top" data-testid="nav-logo" className="flex items-baseline gap-2">
            <span className="font-serif-display text-xl md:text-2xl tracking-tight">
              Kumavat
            </span>
            <span className="font-serif-display italic text-xl md:text-2xl text-[#5e5e5a]">
              Aidanram
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase()}`}
                className="nav-link hover-underline text-[#1a1a18]"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <span className="font-mono-label text-[#5e5e5a]">EST. 1995</span>
            <a
              href="#contact"
              data-testid="nav-cta"
              className="font-mono-label text-[#1a1a18] hover-underline"
            >
              Start a Project →
            </a>
          </div>

          <button
            data-testid="nav-menu-toggle"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden font-mono-label"
            aria-label="Toggle menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-[#121212] text-[#f3f2ee] z-30 flex flex-col justify-center px-8"
            data-testid="mobile-menu"
          >
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-serif-display text-5xl py-3 border-b border-white/10"
                data-testid={`mobile-link-${l.label.toLowerCase()}`}
              >
                <span className="text-white/40 font-mono-label mr-4">
                  0{i + 1}
                </span>
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
