import React from "react";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-[#121212] text-[#f3f2ee] border-t border-white/10 px-6 md:px-12 py-16"
    >
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 md:col-span-6">
          <p className="font-serif-display text-6xl md:text-8xl leading-none tracking-tighter">
            Kumavat
            <br />
            <em className="italic text-[#b24c38]">Aidanram.</em>
          </p>
        </div>

        <div className="col-span-6 md:col-span-2">
          <p className="font-mono-label text-white/50 mb-4">Studio</p>
          <ul className="space-y-2 font-mono-label text-white">
            <li><a className="hover-underline" href="#work">Work</a></li>
            <li><a className="hover-underline" href="#services">Services</a></li>
            <li><a className="hover-underline" href="#manifesto">Manifesto</a></li>
            <li><a className="hover-underline" href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="col-span-6 md:col-span-2">
          <p className="font-mono-label text-white/50 mb-4">Social</p>
          <ul className="space-y-2 font-mono-label text-white">
            <li><a className="hover-underline" href="#">Instagram</a></li>
            <li><a className="hover-underline" href="#">Behance</a></li>
            <li><a className="hover-underline" href="#">LinkedIn</a></li>
          </ul>
        </div>

        <div className="col-span-12 md:col-span-2">
          <p className="font-mono-label text-white/50 mb-4">Council</p>
          <p className="text-white/70 text-sm">
            Reg. Civil Contractor (Class A)
            <br />
            IIID · CoA Empanelled
          </p>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <p className="font-mono-label text-white/40">
          © 2026 Kumavat Aidanram Interiors · All rights reserved
        </p>
        <p className="font-mono-label text-white/40">
          Mira Road · Thane · Mumbai · Maharashtra · India
        </p>
      </div>
    </footer>
  );
}
