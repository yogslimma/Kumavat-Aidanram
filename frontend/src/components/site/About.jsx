import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "@/lib/api";

const ease = [0.76, 0, 0.24, 1];

export default function About() {
  const [company, setCompany] = useState(null);

  useEffect(() => {
    api.get("/company").then((r) => setCompany(r.data)).catch(() => {});
  }, []);

  return (
    <section
      id="about"
      data-testid="about-section"
      className="px-6 md:px-12 py-32 md:py-40 relative"
    >
      <div className="grid grid-cols-12 gap-8 mb-16 md:mb-24">
        <div className="col-span-12 md:col-span-4">
          <p className="font-mono-label text-[#5e5e5a]">[ 02 / Our Story ]</p>
        </div>
        <div className="col-span-12 md:col-span-8">
          <h2 className="font-serif-display text-5xl md:text-7xl leading-[0.98] tracking-tighter">
            One rented room in{" "}
            <em className="italic text-[#b24c38]">Mira Road</em>. Two carpenters.
            A stubborn belief in{" "}
            <em className="italic text-[#b24c38]">Indian craft</em>.
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8 md:gap-12 items-start">
        {/* Founder image + label */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease }}
          className="col-span-12 md:col-span-5"
        >
          <div className="project-frame relative overflow-hidden aspect-[4/5]">
            <img
              src="/company/founder.jpg"
              alt="Aaidanram Kumawat — Founder"
              className="w-full h-full object-cover"
              data-testid="about-founder-image"
            />
            <div className="absolute bottom-4 left-4 text-[#f3f2ee] font-mono-label">
              On-site · Mumbai project
            </div>
          </div>
          <div className="mt-6 flex items-baseline justify-between border-t hairline pt-4">
            <div>
              <p className="font-mono-label text-[#5e5e5a]">Founder</p>
              <p
                className="font-serif-display text-3xl md:text-4xl italic mt-1"
                data-testid="about-founder-name"
              >
                Aaidanram Kumawat
              </p>
            </div>
            <p className="font-mono-label text-[#b24c38]">Since 1995</p>
          </div>
        </motion.div>

        {/* Story */}
        <div className="col-span-12 md:col-span-7 md:pl-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease }}
          >
            {(company?.story || []).map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease, delay: 0.1 + i * 0.12 }}
                className="text-[16px] md:text-[18px] leading-[1.75] text-[#1a1a18] mb-6 md:mb-8 max-w-2xl"
                data-testid={`about-story-p-${i}`}
              >
                {i === 0 && (
                  <span className="font-serif-display italic text-[#b24c38] mr-2">
                    ¶
                  </span>
                )}
                {para}
              </motion.p>
            ))}
          </motion.div>

          {/* Mini stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 border-t hairline pt-8 mt-4">
            {[
              ["25K+", "Projects"],
              ["50+", "Companies"],
              ["25+", "Team"],
              ["31 yrs", "Since 1995"],
            ].map(([num, label]) => (
              <div key={label} className="flex flex-col">
                <span className="font-serif-display text-3xl md:text-4xl italic text-[#1a1a18]">
                  {num}
                </span>
                <span className="font-mono-label text-[#5e5e5a] mt-1">{label}</span>
              </div>
            ))}
          </div>

          <a
            href="#contact"
            data-testid="about-cta"
            className="inline-block mt-10 font-mono-label text-[#1a1a18] hover-underline"
          >
            Talk to Aaidanram about your project →
          </a>
        </div>
      </div>
    </section>
  );
}
