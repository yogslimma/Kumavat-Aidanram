import React from "react";
import { motion } from "framer-motion";

const chapters = [
  {
    num: "01",
    title: "Storytellers of Space",
    body: "We are storytellers of spaces, creators of atmospheres, and builders of dreams. Every project begins with a brief — and ends with a room that carries its client's character.",
    image: "https://images.pexels.com/photos/3964666/pexels-photo-3964666.jpeg",
    caption: "Jacobs office · Mumbai site, 2024",
  },
  {
    num: "02",
    title: "Quality, Not Compromise",
    body: "Our tradespeople are among the most experienced in Mumbai. Thorough preparation, correct application, and full technical support from top manufacturers — nothing less makes it onto our sites.",
    image: "https://images.pexels.com/photos/37779771/pexels-photo-37779771.jpeg",
    caption: "Site inspection · Tagros Corporate HQ",
  },
  {
    num: "03",
    title: "Professionalism as Habit",
    body: "A trained team including administration keeps every project on time, on scope and on budget. We work efficiently on site — and always leave it tidier than we found it.",
    image: "https://images.pexels.com/photos/13068366/pexels-photo-13068366.jpeg",
    caption: "BNP Paribas reception · Mumbai",
  },
];

const ease = [0.76, 0, 0.24, 1];

export default function Manifesto() {
  return (
    <section
      id="manifesto"
      data-testid="manifesto-section"
      className="px-6 md:px-12 py-32 md:py-40"
    >
      <div className="grid grid-cols-12 gap-8 mb-20 md:mb-28">
        <div className="col-span-12 md:col-span-4">
          <p className="font-mono-label text-[#5e5e5a]">
            [ Manifesto — Three Chapters ]
          </p>
        </div>
        <div className="col-span-12 md:col-span-8">
          <h2 className="font-serif-display text-4xl md:text-6xl leading-[1.05] tracking-tighter max-w-3xl">
            A studio is a set of stubborn beliefs made physical. Ours,{" "}
            <em className="italic text-[#b24c38]">written down</em>, in order.
          </h2>
        </div>
      </div>

      <div className="space-y-24 md:space-y-40">
        {chapters.map((c, idx) => (
          <motion.article
            key={c.num}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1, ease }}
            className={`grid grid-cols-12 gap-8 items-center ${
              idx % 2 === 1 ? "md:[&>.text-col]:order-2" : ""
            }`}
            data-testid={`manifesto-chapter-${c.num}`}
          >
            <div className="text-col col-span-12 md:col-span-5">
              <div className="section-num text-[#b24c38] text-6xl md:text-7xl mb-6">
                [ {c.num} ]
              </div>
              <h3 className="font-serif-display text-4xl md:text-5xl leading-[1.05] tracking-tight mb-6">
                {c.title}
              </h3>
              <p className="text-[15px] md:text-[17px] leading-relaxed text-[#1a1a18] max-w-md">
                {c.body}
              </p>
              <div className="mt-8 h-[1px] w-24 bg-[#1a1a18]" />
            </div>

            <div className="col-span-12 md:col-span-7">
              <div className="project-frame relative overflow-hidden aspect-[4/5] md:aspect-[5/4]">
                <motion.img
                  src={c.image}
                  alt={c.title}
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.15 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease }}
                />
                <div className="absolute bottom-4 left-4 text-[#f3f2ee] font-mono-label">
                  {c.caption}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
