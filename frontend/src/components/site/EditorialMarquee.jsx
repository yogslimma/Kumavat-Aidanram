import React from "react";
import Marquee from "react-fast-marquee";

const words = [
  "Kumavat Aidanram Interiors",
  "Interior · Painting · Electrical",
  "Tiles · Flooring · Civil",
  "Mira Road · Thane · Mumbai",
  "Since 1995",
];

export default function EditorialMarquee() {
  return (
    <section
      data-testid="editorial-marquee"
      className="border-y hairline bg-[#f3f2ee] overflow-hidden"
    >
      <Marquee speed={22} gradient={false} className="py-8 md:py-10">
        {words.concat(words).map((w, i) => (
          <span
            key={i}
            className="marquee-word text-[10vw] md:text-[7vw] leading-none flex items-center gap-10 md:gap-16 mx-6 md:mx-10 whitespace-nowrap"
          >
            {w}
            <span aria-hidden className="text-[#b24c38] not-italic">
              ✦
            </span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
