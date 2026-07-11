import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchRates } from "@/lib/api";

const ease = [0.76, 0, 0.24, 1];

export default function Services() {
  const [rates, setRates] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchRates().then(setRates).catch(() => setRates([]));
  }, []);

  const categories = ["All", "Interior", "Painting", "Electrical", "Flooring", "Civil"];
  const filtered = filter === "All" ? rates : rates.filter((r) => r.category === filter);

  return (
    <section
      id="services"
      data-testid="services-section"
      className="bg-[#121212] text-[#f3f2ee] px-6 md:px-12 py-32 md:py-40"
    >
      <div className="grid grid-cols-12 gap-8 mb-16 md:mb-20">
        <div className="col-span-12 md:col-span-4">
          <p className="font-mono-label text-[#8a8b86]">
            [ 04 / Services & Rates ]
          </p>
        </div>
        <div className="col-span-12 md:col-span-8">
          <h2 className="font-serif-display text-4xl md:text-6xl leading-[1.05] tracking-tighter">
            An honest{" "}
            <em className="italic text-[#b24c38]">rate card</em>. No opaque
            estimates, no midnight revisions.
          </h2>
        </div>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-8 mb-10 border-b border-white/10 pb-6">
        {categories.map((c) => (
          <button
            key={c}
            data-testid={`rate-filter-${c.toLowerCase()}`}
            onClick={() => setFilter(c)}
            className={`font-mono-label transition-colors ${
              filter === c ? "text-[#b24c38]" : "text-white/70 hover:text-white"
            }`}
          >
            {c} {filter === c && "◍"}
          </button>
        ))}
        <span className="ml-auto font-mono-label text-white/50 hidden md:inline">
          Rates valid ~ FY 2025-26 · GST extra
        </span>
      </div>

      {/* Rate table */}
      <div className="border-t border-white/10">
        {filtered.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease, delay: i * 0.05 }}
            className="rate-row grid grid-cols-12 gap-4 items-center py-6 border-b border-white/10"
            data-testid={`rate-item-${r.id}`}
          >
            <span className="col-span-1 font-mono-label text-white/50">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="col-span-6 md:col-span-5">
              <div className="font-serif-display text-2xl md:text-3xl leading-tight">
                {r.service}
              </div>
              {r.notes && (
                <div className="text-white/50 text-sm mt-1 max-w-md">
                  {r.notes}
                </div>
              )}
            </div>
            <div className="col-span-2 md:col-span-2 font-mono-label text-white/70">
              {r.category}
            </div>
            <div className="col-span-3 md:col-span-2 font-mono-label text-white/50 hidden sm:block">
              {r.unit}
            </div>
            <div className="col-span-3 md:col-span-2 text-right font-serif-display italic text-2xl md:text-3xl text-[#f3f2ee]">
              {r.rate}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <p className="max-w-md text-white/70 text-sm leading-relaxed">
          Every quotation is preceded by a site visit, a soil test and a
          measured drawing. We do not price blind.
        </p>
        <a
          href="#contact"
          data-testid="services-cta"
          className="font-mono-label text-[#f3f2ee] hover-underline"
        >
          Request a detailed quotation →
        </a>
      </div>
    </section>
  );
}
