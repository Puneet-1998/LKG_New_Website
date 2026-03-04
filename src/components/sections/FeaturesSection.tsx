"use client";

import { useRef, useEffect, useState } from "react";
import {
  Zap,
  MapPin,
  Shield,
  Headphones,
  Code,
  BadgeIndianRupee,
} from "lucide-react";
import { FEATURES } from "@/lib/constants";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  MapPin,
  Shield,
  Headphones,
  Code,
  BadgeIndianRupee,
};

const ACCENT_COLORS = [
  "from-secondary to-pink-600",
  "from-accent to-blue-600",
  "from-success to-emerald-600",
  "from-warning to-orange-500",
  "from-purple-500 to-violet-600",
  "from-cyan-500 to-teal-500",
];

export default function FeaturesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setHeaderVisible(true); },
      { threshold: 0.3 }
    );
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-24 bg-surface-dark overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pattern-grid" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-1.5 bg-accent/10 border border-accent/20 rounded-full text-xs font-semibold text-blue-400 uppercase tracking-wider mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 font-display">
            Why Businesses Choose{" "}
            <span className="gradient-text">LKG Infosolutions</span>
          </h2>
          <p className="text-lg text-white/60 leading-relaxed">
            We combine cutting-edge technology with deep domain expertise to deliver
            payment solutions that businesses can rely on.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof FEATURES)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const Icon = ICON_MAP[feature.icon] || Zap;
  const accentColor = ACCENT_COLORS[index % ACCENT_COLORS.length];

  return (
    <div
      ref={ref}
      className={`group relative p-8 rounded-2xl glass-card hover:border-secondary/30 transition-all duration-500 hover:shadow-xl hover:shadow-secondary/5 hover:-translate-y-1 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Glow on hover */}
      <div className={`absolute -inset-px rounded-2xl bg-gradient-to-r ${accentColor} opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl`} />

      <div className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${accentColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-7 h-7 text-white" />
      </div>

      <h3 className="relative text-xl font-bold text-white mb-3">{feature.title}</h3>
      <p className="relative text-white/60 leading-relaxed text-sm">{feature.description}</p>
    </div>
  );
}
