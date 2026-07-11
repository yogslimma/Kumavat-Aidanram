import React from "react";
import { motion } from "framer-motion";

const ease = [0.76, 0, 0.24, 1];
const WA = "https://wa.me/919870208351?text=Hi%20Aaidanram%2C%20I%27d%20like%20to%20discuss%20a%20project.";

export default function DiscussProject() {
  return (
    <section
      id="discuss"
      data-testid="discuss-section"
      className="bg-[#f3f2ee] px-6 md:px-12 py-32 md:py-40 relative overflow-hidden"
    >
      <div className="max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="font-mono-label text-[#5e5e5a] mb-8"
        >
          [ 08 / Let&apos;s Talk ]
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="font-serif-display leading-[0.95] tracking-tighter text-[12vw] md:text-[9vw]"
        >
          Have a site.
          <br />
          <em className="italic text-[#b24c38]">Have a room.</em>
          <br />
          Let&apos;s talk about it.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease, delay: 0.3 }}
          className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 border-t hairline pt-10"
        >
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="discuss-whatsapp"
            className="group flex items-center justify-between border hairline p-6 hover:bg-[#121212] hover:text-[#f3f2ee] transition-colors duration-500"
          >
            <div>
              <p className="font-mono-label text-[#5e5e5a] group-hover:text-white/50 mb-2">
                Fastest — 5 minutes
              </p>
              <p className="font-serif-display text-2xl md:text-3xl italic">
                WhatsApp Aaidanram
              </p>
              <p className="font-mono-label mt-3 group-hover:text-white/70">
                +91 98702 08351
              </p>
            </div>
            <span className="font-serif-display italic text-4xl">→</span>
          </a>

          <a
            href="tel:+919870208351"
            data-testid="discuss-call"
            className="group flex items-center justify-between border hairline p-6 hover:bg-[#121212] hover:text-[#f3f2ee] transition-colors duration-500"
          >
            <div>
              <p className="font-mono-label text-[#5e5e5a] group-hover:text-white/50 mb-2">
                Talk in person
              </p>
              <p className="font-serif-display text-2xl md:text-3xl italic">
                Call the Firm
              </p>
              <p className="font-mono-label mt-3 group-hover:text-white/70">
                Mon–Sat · 10–7
              </p>
            </div>
            <span className="font-serif-display italic text-4xl">→</span>
          </a>

          <a
            href="mailto:aidanramk@gmail.com?subject=Project%20Enquiry%20—%20Kumavat%20Aidanram"
            data-testid="discuss-email"
            className="group flex items-center justify-between border hairline p-6 hover:bg-[#121212] hover:text-[#f3f2ee] transition-colors duration-500"
          >
            <div>
              <p className="font-mono-label text-[#5e5e5a] group-hover:text-white/50 mb-2">
                Write in detail
              </p>
              <p className="font-serif-display text-2xl md:text-3xl italic">
                Email the Firm
              </p>
              <p className="font-mono-label mt-3 group-hover:text-white/70">
                aidanramk@gmail.com
              </p>
            </div>
            <span className="font-serif-display italic text-4xl">→</span>
          </a>
        </motion.div>

        <p className="mt-10 text-sm text-[#5e5e5a] max-w-lg leading-relaxed">
          Every quotation begins with a free site visit and measured drawing.
          We reply personally within 24 hours — no sales funnels.
        </p>
      </div>
    </section>
  );
}
