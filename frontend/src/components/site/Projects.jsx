import React, { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { fetchProjects } from "@/lib/api";

const ease = [0.76, 0, 0.24, 1];
const CATEGORIES = ["All", "Corporate", "Retail", "Residential", "Hospitality", "Civil"];

// Bento span map for asymmetry
const SPANS = [
  "col-span-12 md:col-span-8 md:row-span-2",
  "col-span-12 md:col-span-4",
  "col-span-12 md:col-span-4",
  "col-span-12 md:col-span-5",
  "col-span-12 md:col-span-7",
  "col-span-12 md:col-span-6",
];
const ASPECTS = [
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-[16/10]",
  "aspect-[5/4]",
];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState("All");
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 300, damping: 30 });
  const sy = useSpring(my, { stiffness: 300, damping: 30 });

  useEffect(() => {
    fetchProjects().then(setProjects).catch(() => setProjects([]));
  }, []);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [projects, filter]
  );

  useEffect(() => {
    const move = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mx, my]);

  return (
    <section
      id="work"
      data-testid="projects-section"
      className="px-6 md:px-12 py-32 md:py-40 relative"
    >
      <div className="grid grid-cols-12 gap-8 mb-14">
        <div className="col-span-12 md:col-span-4">
          <p className="font-mono-label text-[#5e5e5a]">[ 05 / Selected Work ]</p>
        </div>
        <div className="col-span-12 md:col-span-8">
          <h2 className="font-serif-display text-4xl md:text-6xl leading-[1.05] tracking-tighter">
            Twelve rooms in Mumbai, chosen from{" "}
            <em className="italic text-[#b24c38]">twenty-five thousand</em>{" "}
            projects delivered since 1995.
          </h2>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mb-12 border-t hairline pt-6">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            data-testid={`project-filter-${c.toLowerCase()}`}
            onClick={() => setFilter(c)}
            className={`nav-link transition-colors ${
              filter === c ? "text-[#b24c38]" : "text-[#5e5e5a] hover:text-[#1a1a18]"
            }`}
          >
            {c}
            {filter === c && <span className="ml-2">●</span>}
          </button>
        ))}
        <span className="ml-auto font-mono-label text-[#5e5e5a]">
          {filtered.length} shown
        </span>
      </div>

      {/* Cursor label */}
      <motion.div
        style={{ x: sx, y: sy }}
        className={`cursor-label ${hovered ? "is-visible" : ""}`}
      >
        View Project →
      </motion.div>

      <div
        className="grid grid-cols-12 gap-6 md:gap-8"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {filtered.map((p, i) => (
          <motion.a
            key={p.id}
            href={`#${p.id}`}
            data-testid={`project-card-${p.id}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, ease, delay: (i % 3) * 0.08 }}
            className={`${SPANS[i % SPANS.length]} group block`}
          >
            <div className={`project-frame ${ASPECTS[i % ASPECTS.length]}`}>
              <img
                src={p.cover_image}
                alt={p.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#121212]/0 group-hover:bg-[#121212]/25 transition-colors duration-500" />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <div>
                <div className="font-serif-display text-2xl md:text-3xl tracking-tight">
                  {p.title}
                </div>
                <div className="font-mono-label text-[#5e5e5a] mt-1">
                  {p.client ? `${p.client} · ` : ""}{p.category} · {p.location}
                </div>
              </div>
              <div className="font-mono-label text-[#5e5e5a] shrink-0">
                {p.year}
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
