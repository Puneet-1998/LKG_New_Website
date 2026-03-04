"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { STATS } from "@/lib/constants";

export default function StatsSection() {
  const [triggered, setTriggered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTriggered(true); },
      { threshold: 0.4 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 bg-primary overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 via-transparent to-accent/10" />
        <div className="absolute inset-0 pattern-dots" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-display">
            Our Impact in <span className="gradient-text">Numbers</span>
          </h2>
          <p className="text-white/60 text-lg">
            Growing every day with businesses across India
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {STATS.map((stat, index) => (
            <AnimatedCounter
              key={stat.label}
              target={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              triggered={triggered}
              delay={index * 200}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function AnimatedCounter({
  target,
  suffix,
  label,
  triggered,
  delay,
}: {
  target: number;
  suffix: string;
  label: string;
  triggered: boolean;
  delay: number;
}) {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  const formatNumber = useCallback((num: number): string => {
    if (target >= 100000) {
      const lakhs = num / 100000;
      return lakhs >= 10 ? `${Math.floor(lakhs)}` : lakhs.toFixed(1);
    }
    return num.toLocaleString("en-IN");
  }, [target]);

  const getDisplaySuffix = useCallback((): string => {
    if (target >= 100000) return " Lakh+";
    return suffix;
  }, [target, suffix]);

  useEffect(() => {
    if (!triggered || hasRun.current) return;
    hasRun.current = true;

    const timeout = setTimeout(() => {
      const duration = 2000;
      let start: number | null = null;

      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * target));
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    }, delay);

    return () => clearTimeout(timeout);
  }, [triggered, target, delay]);

  return (
    <div className="text-center">
      <div className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-3 tabular-nums">
        {triggered ? formatNumber(count) : "0"}
        <span className="text-2xl sm:text-3xl">{triggered ? getDisplaySuffix() : ""}</span>
      </div>
      <p className="text-sm sm:text-base text-white/50 font-medium">{label}</p>
    </div>
  );
}
