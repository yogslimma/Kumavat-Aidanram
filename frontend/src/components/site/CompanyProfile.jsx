import React from "react";
import { motion } from "framer-motion";

const ease = [0.76, 0, 0.24, 1];

const values = [
  {
    tag: "I.",
    title: "Quality",
    body:
      "Our tradespeople are some of the most experienced available. This ensures that all our projects include thorough preparation, application and inspections. We access only quality products, which includes full technical support from the manufacturers.",
    stat: "25+",
    statLabel: "Skilled craftspeople on staff",
  },
  {
    tag: "II.",
    title: "Professionalism",
    body:
      "Our trained team — including administration — ensures that projects work on time, on scope and on budget. Working well as a team, we are efficient when we are on site, and we will leave sites tidy on completion.",
    stat: "24 hrs",
    statLabel: "Reply promise for every enquiry",
  },
];

const turnover = [
  { year: "FY 22–23", value: "₹ 1.5 Cr", pct: 42 },
  { year: "FY 23–24", value: "₹ 1.8 Cr", pct: 52 },
  { year: "FY 24–25", value: "₹ 2.0 Cr", pct: 58 },
  { year: "FY 25–26", value: "₹ 3.5 Cr", pct: 100 },
];

export default function CompanyProfile() {
  return (
    <section
      id="profile"
      data-testid="profile-section"
      className="bg-[#121212] text-[#f3f2ee] px-6 md:px-12 py-32 md:py-40"
    >
      <div className="grid grid-cols-12 gap-8 mb-16">
        <div className="col-span-12 md:col-span-4">
          <p className="font-mono-label text-[#8a8b86]">
            [ 04 / Studio Profile ]
          </p>
        </div>
        <div className="col-span-12 md:col-span-8">
          <h2 className="font-serif-display text-4xl md:text-6xl leading-[1.02] tracking-tighter">
            Two beliefs that have never{" "}
            <em className="italic text-[#b24c38]">changed</em> in thirty-one
            years.
          </h2>
        </div>
      </div>

      {/* Quality + Professionalism side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mb-24 md:mb-32">
        {values.map((v, i) => (
          <motion.article
            key={v.tag}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, ease, delay: i * 0.15 }}
            className="border border-white/10 p-8 md:p-12 relative overflow-hidden group hover:border-[#b24c38] transition-colors duration-500"
            data-testid={`profile-value-${i}`}
          >
            <p className="font-serif-display italic text-[#b24c38] text-4xl md:text-5xl mb-4">
              {v.tag}
            </p>
            <h3 className="font-serif-display text-4xl md:text-5xl tracking-tight mb-6">
              {v.title}
            </h3>
            <p className="text-white/70 text-[15px] md:text-[16px] leading-relaxed max-w-lg mb-10">
              {v.body}
            </p>
            <div className="flex items-baseline gap-6 border-t border-white/10 pt-6">
              <span className="font-serif-display text-4xl md:text-5xl italic">
                {v.stat}
              </span>
              <span className="font-mono-label text-white/50 max-w-[10rem]">
                {v.statLabel}
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Turnover growth */}
      <div className="grid grid-cols-12 gap-8 items-end">
        <div className="col-span-12 md:col-span-4">
          <p className="font-mono-label text-[#8a8b86] mb-2">
            [ Studio Growth ]
          </p>
          <h3 className="font-serif-display text-3xl md:text-4xl tracking-tight">
            Turnover, honest and{" "}
            <em className="italic text-[#b24c38]">on the record</em>.
          </h3>
          <p className="text-white/60 text-sm mt-4 max-w-xs leading-relaxed">
            Turnover reported from the studio's own books, updated at the
            close of each financial year.
          </p>
        </div>

        <div className="col-span-12 md:col-span-8">
          <div className="border-t border-white/10 pt-8">
            {turnover.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.12 }}
                data-testid={`turnover-row-${i}`}
                className="grid grid-cols-12 items-center gap-6 border-b border-white/10 py-6"
              >
                <span className="col-span-3 md:col-span-2 font-mono-label text-white/60">
                  {t.year}
                </span>
                <div className="col-span-6 md:col-span-8 h-[2px] bg-white/10 relative overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${t.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease, delay: 0.3 + i * 0.15 }}
                    className="h-full bg-[#b24c38] absolute left-0 top-0"
                  />
                </div>
                <span className="col-span-3 md:col-span-2 font-serif-display italic text-2xl md:text-3xl text-right">
                  {t.value}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
