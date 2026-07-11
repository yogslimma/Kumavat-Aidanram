import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fetchTestimonials } from "@/lib/api";

const ease = [0.76, 0, 0.24, 1];

export default function Testimonials() {
  const [items, setItems] = useState([]);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    fetchTestimonials().then(setItems).catch(() => setItems([]));
  }, []);

  const current = items[idx];

  return (
    <section
      id="studio"
      data-testid="testimonials-section"
      className="bg-[#ebeae4] px-6 md:px-12 py-32 md:py-40"
    >
      <div className="grid grid-cols-12 gap-8 mb-16">
        <div className="col-span-12 md:col-span-4">
          <p className="font-mono-label text-[#5e5e5a]">[ 06 / Voices ]</p>
        </div>
        <div className="col-span-12 md:col-span-8">
          <h2 className="font-serif-display text-4xl md:text-5xl tracking-tighter leading-[1.05]">
            What our{" "}
            <em className="italic text-[#b24c38]">clients say</em> when the
            drawings are put away.
          </h2>
        </div>
      </div>

      {current && (
        <div className="grid grid-cols-12 gap-8 items-start">
          <div className="col-span-12 md:col-span-8">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7, ease }}
                className="font-serif-display text-3xl md:text-5xl leading-[1.15] tracking-tight max-w-4xl"
                data-testid="testimonial-quote"
              >
                <span className="text-[#b24c38] mr-2">“</span>
                {current.quote}
                <span className="text-[#b24c38] ml-1">”</span>
              </motion.blockquote>
            </AnimatePresence>

            <div className="mt-10 flex items-center gap-6 border-t hairline pt-6">
              <div>
                <div className="font-serif-display text-xl">{current.client}</div>
                <div className="font-mono-label text-[#5e5e5a] mt-1">
                  {current.role}
                </div>
              </div>
              <div className="ml-auto flex gap-3">
                <button
                  onClick={() => setIdx((i) => (i - 1 + items.length) % items.length)}
                  className="w-11 h-11 border hairline hover:bg-[#1a1a18] hover:text-[#f3f2ee] transition-colors"
                  data-testid="testimonial-prev"
                  aria-label="Previous"
                >
                  ←
                </button>
                <button
                  onClick={() => setIdx((i) => (i + 1) % items.length)}
                  className="w-11 h-11 border hairline hover:bg-[#1a1a18] hover:text-[#f3f2ee] transition-colors"
                  data-testid="testimonial-next"
                  aria-label="Next"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-4 md:pl-8 md:border-l hairline">
            <p className="font-mono-label text-[#5e5e5a] mb-3">Featured project</p>
            <p className="font-serif-display italic text-2xl">{current.project}</p>
            <p className="mt-4 text-sm text-[#5e5e5a] max-w-xs">
              Every relationship starts with a walk through the site and ends
              with a set of keys. Everything between is our craft.
            </p>
            <p className="mt-8 font-mono-label text-[#5e5e5a]">
              {String(idx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
