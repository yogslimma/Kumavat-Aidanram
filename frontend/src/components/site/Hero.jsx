import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const HERO_LINES = [
  { plain: "Crafting", italic: "space" },
  { plain: "and", italic: "structure" },
  { plain: "in equal", italic: "measure." },
];

const ease = [0.76, 0, 0.24, 1];

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timeout = setTimeout(() => {
      document.body.style.overflow = "";
    }, 1400);
    return () => {
      clearTimeout(timeout);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="top"
      data-testid="hero-section"
      className="relative min-h-[100svh] pt-28 md:pt-40 pb-16 px-6 md:px-12 overflow-hidden"
    >
      {/* Meta line */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease }}
        className="flex items-center justify-between font-mono-label text-[#5e5e5a]"
      >
        <span>[ Studio No. 07 — Mira Road, Thane ]</span>
        <span className="hidden sm:inline">Interior ✦ Painting ✦ Electrical ✦ Tiles ✦ Flooring ✦ Civil</span>
        <span>2026 — Portfolio Vol. IX</span>
      </motion.div>

      {/* Massive kinetic headline */}
      <motion.div style={{ y: textY }} className="mt-16 md:mt-20">
        {HERO_LINES.map((line, i) => (
          <span
            key={i}
            className="reveal-line font-serif-display leading-[0.95] text-[16vw] md:text-[13vw] tracking-tighter"
          >
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease, delay: 0.2 + i * 0.15 }}
              className="inline-block"
            >
              {line.plain}{" "}
              <em className="italic text-[#b24c38] font-light">{line.italic}</em>
            </motion.span>
          </span>
        ))}
      </motion.div>

      {/* Bottom section: caption + clipped image */}
      <div className="mt-20 md:mt-24 grid grid-cols-12 gap-8 items-end">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9, ease }}
          className="col-span-12 md:col-span-4 md:pr-8"
        >
          <p className="font-mono-label text-[#5e5e5a] mb-4">[ 01 / Foundation ]</p>
          <p className="text-[15px] md:text-base leading-relaxed text-[#1a1a18] max-w-sm">
            We are storytellers of spaces, creators of atmospheres, and
            builders of dreams. Our journey began with a singular vision — to
            transform ordinary spaces into{" "}
            <em className="font-serif-display italic text-[#b24c38]">
              extraordinary experiences.
            </em>
          </p>
        </motion.div>

        <div className="col-span-12 md:col-span-8">
          <div className="relative overflow-hidden aspect-[16/10]">
            <motion.img
              src="https://images.unsplash.com/photo-1564078516393-cf04bd966897"
              alt="Featured interior"
              style={{ y: imageY, scale: imageScale }}
              className="absolute inset-0 w-full h-full object-cover clip-mask-in"
              data-testid="hero-image"
            />
            <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-[#f3f2ee] font-mono-label">
              Tagros Corporate HQ — Mumbai, 2024
            </div>
            <div className="absolute top-4 right-4 md:top-6 md:right-6 text-[#f3f2ee] font-mono-label">
              [ N 19.2807° / E 72.8544° ]
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-y-8 border-t hairline pt-8"
      >
        {[
          ["25K+", "Projects delivered"],
          ["31", "Years in craft"],
          ["4.2M", "Sq.ft executed"],
          ["11", "Master craftsmen on staff"],
        ].map(([num, label]) => (
          <div key={label} className="flex flex-col">
            <span className="font-serif-display text-5xl md:text-6xl">
              {num}
            </span>
            <span className="font-mono-label text-[#5e5e5a] mt-2">{label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
