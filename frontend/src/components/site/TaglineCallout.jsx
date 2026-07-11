import React from "react";
import { motion } from "framer-motion";

const ease = [0.76, 0, 0.24, 1];

const words = [
  "storytellers", "of", "spaces,",
  "creators", "of", "atmospheres,",
  "&", "builders", "of", "dreams.",
];

export default function TaglineCallout() {
  return (
    <section
      data-testid="tagline-section"
      className="bg-[#f3f2ee] px-6 md:px-12 py-24 md:py-36 relative"
    >
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 md:col-span-3">
          <p className="font-mono-label text-[#5e5e5a] mb-6">
            [ Studio Manifesto ]
          </p>
          <p className="text-[#5e5e5a] text-sm max-w-xs leading-relaxed">
            Written on our first office wall in Mira Road, 1995. Still the
            first sentence of every project brief we accept.
          </p>
        </div>

        <div className="col-span-12 md:col-span-9">
          <h2
            className="font-serif-display leading-[0.98] tracking-tighter text-[10vw] md:text-[6.5vw]"
            data-testid="tagline-headline"
          >
            <span className="text-[#5e5e5a] italic font-light block mb-4 text-2xl md:text-3xl not-italic tracking-widest uppercase">
              — We are —
            </span>
            <span className="flex flex-wrap gap-x-4 md:gap-x-6 gap-y-2 items-baseline">
              {words.map((w, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={{ duration: 0.9, ease, delay: i * 0.05 }}
                  className={
                    ["atmospheres,", "dreams.", "spaces,"].includes(w)
                      ? "italic text-[#b24c38] font-light"
                      : ""
                  }
                >
                  {w}
                </motion.span>
              ))}
            </span>
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.6 }}
            className="mt-10 md:mt-14 flex items-center gap-4"
          >
            <span className="h-[1px] w-16 md:w-24 bg-[#1a1a18]" />
            <p className="font-mono-label text-[#1a1a18]">
              Aaidanram Kumawat · Founder · Since 1995
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
