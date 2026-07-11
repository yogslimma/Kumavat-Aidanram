import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { api } from "@/lib/api";

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    api
      .get("/clients")
      .then((r) => {
        setClients(r.data.clients || []);
        setCount(r.data.count || (r.data.clients || []).length);
      })
      .catch(() => {});
  }, []);

  if (!clients.length) return null;

  return (
    <section
      id="clients"
      data-testid="clients-section"
      className="bg-[#f3f2ee] border-y hairline py-16 md:py-24"
    >
      <div className="px-6 md:px-12 grid grid-cols-12 gap-8 mb-10">
        <div className="col-span-12 md:col-span-4">
          <p className="font-mono-label text-[#5e5e5a]">[ 03 / Trusted By ]</p>
          <p className="font-serif-display italic text-5xl md:text-6xl text-[#b24c38] mt-2">
            {count}+
          </p>
          <p className="font-mono-label text-[#5e5e5a] mt-1">Companies served</p>
        </div>
        <div className="col-span-12 md:col-span-8">
          <h2 className="font-serif-display text-3xl md:text-5xl leading-[1.05] tracking-tight max-w-3xl">
            Fifty-plus brands who let us{" "}
            <em className="italic text-[#b24c38]">build their rooms</em>.
          </h2>
        </div>
      </div>

      <Marquee speed={30} gradient={false} pauseOnHover>
        {clients.concat(clients).map((c, i) => (
          <div
            key={i}
            className="flex items-center gap-8 md:gap-12 mx-6 md:mx-10"
          >
            <span className="font-serif-display italic text-3xl md:text-5xl tracking-tight text-[#1a1a18] whitespace-nowrap">
              {c}
            </span>
            <span className="text-[#b24c38] text-2xl" aria-hidden>
              ✦
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
