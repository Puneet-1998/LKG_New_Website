"use client";

import { useRef, useEffect, useState } from "react";

const PARTNER_ITEMS = [
  { name: "NPCI", abbr: "NPCI" },
  { name: "Bharat BillPay", abbr: "BBPS" },
  { name: "FASTag", abbr: "FASTag" },
  { name: "UPI", abbr: "UPI" },
  { name: "RuPay", abbr: "RuPay" },
  { name: "NHAI", abbr: "NHAI" },
  { name: "VISA", abbr: "VISA" },
  { name: "Mastercard", abbr: "MC" },
];

export default function PartnersMarquee() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const doubled = [...PARTNER_ITEMS, ...PARTNER_ITEMS];

  return (
    <section
      ref={sectionRef}
      className="relative py-16 bg-surface-dark border-y border-white/5 overflow-hidden"
    >
      <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
        <p className="text-center text-sm text-white/40 uppercase tracking-widest mb-10">
          Trusted by Leading Organizations Across India
        </p>

        {/* Marquee Container */}
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-surface-dark to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-surface-dark to-transparent z-10" />

          <div className="flex animate-marquee">
            {doubled.map((partner, i) => (
              <div
                key={`${partner.name}-${i}`}
                className="flex-shrink-0 mx-8 group"
              >
                <div className="w-32 h-16 flex items-center justify-center rounded-xl border border-white/5 bg-white/5 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 hover:border-secondary/30 transition-all duration-300 cursor-default">
                  <span className="text-lg font-bold text-white/70 group-hover:text-white transition-colors">
                    {partner.abbr}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
