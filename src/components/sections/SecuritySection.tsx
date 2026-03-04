"use client";

import { useRef, useEffect, useState } from "react";
import { Lock, ShieldCheck, Radar, ServerCog } from "lucide-react";
import { SECURITY_FEATURES } from "@/lib/constants";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Lock,
  ShieldCheck,
  Radar,
  ServerCog,
};

export default function SecuritySection() {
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
      {/* Circuit Board Pattern */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 50 30 M 50 70 L 50 100 M 0 50 L 30 50 M 70 50 L 100 50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" fill="none" />
              <circle cx="50" cy="50" r="3" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <circle cx="50" cy="30" r="2" fill="rgba(255,255,255,0.03)" />
              <circle cx="50" cy="70" r="2" fill="rgba(255,255,255,0.03)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-success/10 border border-success/20 rounded-full mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-success" />
            <span className="text-xs font-semibold text-success uppercase tracking-wider">
              Enterprise Security
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 font-display">
            Bank-Grade Security{" "}
            <span className="gradient-text">You Can Trust</span>
          </h2>
          <p className="text-lg text-white/60 leading-relaxed">
            Your financial data is protected by multiple layers of security.
            We adhere to the highest standards of data protection and privacy.
          </p>
        </div>

        {/* Security Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SECURITY_FEATURES.map((feature, index) => (
            <SecurityCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>

        {/* Trust Badges */}
        <div className={`mt-16 flex flex-wrap justify-center gap-6 transition-all duration-700 delay-500 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {["NPCI Authorized", "BBPS Certified", "Secure Payments"].map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/5"
            >
              <ShieldCheck className="w-4 h-4 text-success" />
              <span className="text-sm text-white/70 font-medium">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SecurityCard({
  feature,
  index,
}: {
  feature: (typeof SECURITY_FEATURES)[number];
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

  const Icon = ICON_MAP[feature.icon] || Lock;

  return (
    <div
      ref={ref}
      className={`group text-center p-8 rounded-2xl glass-card hover:border-success/30 transition-all duration-500 hover:shadow-xl hover:shadow-success/5 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-success/20 to-accent/20 border border-white/10 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-8 h-8 text-success" />
      </div>
      <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
      <p className="text-sm text-white/50 leading-relaxed">{feature.description}</p>
    </div>
  );
}
