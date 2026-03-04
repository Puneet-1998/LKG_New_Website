"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Route,
  Smartphone,
  QrCode,
  Receipt,
  CreditCard,
  ArrowRightLeft,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Highway: Route,
  Smartphone,
  QrCode,
  Receipt,
  CreditCard,
  ArrowRightLeft,
};

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader />
        <div className="space-y-20 mt-16">
          {SERVICES.map((service, index) => (
            <ServiceBlock key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader() {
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

  return (
    <div ref={ref} className={`text-center max-w-3xl mx-auto transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      <span className="inline-block px-4 py-1.5 bg-secondary/10 border border-secondary/20 rounded-full text-xs font-semibold text-secondary uppercase tracking-wider mb-4">
        Our Services
      </span>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 font-display">
        Everything You Need to{" "}
        <span className="gradient-text">Power Your Payments</span>
      </h2>
      <p className="text-lg text-white/60 leading-relaxed">
        From FASTag billing to digital collections, we provide end-to-end payment
        infrastructure for businesses across India.
      </p>
    </div>
  );
}

function ServiceBlock({
  service,
  index,
}: {
  service: (typeof SERVICES)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const isReversed = index % 2 === 1;
  const Icon = ICON_MAP[service.icon] || Route;

  return (
    <div
      ref={ref}
      className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center transition-all duration-700 delay-100 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Illustration / Icon Block */}
      <div className={`${isReversed ? "lg:order-2" : ""}`}>
        <div className="relative aspect-[4/3] rounded-2xl bg-gradient-to-br from-surface-dark to-primary border border-white/10 overflow-hidden group">
          {/* Background Pattern */}
          <div className="absolute inset-0 pattern-dots opacity-50" />

          {/* Large Icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-secondary/20 to-accent/20 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <Icon className="w-16 h-16 text-white/80" />
            </div>
          </div>

          {/* Decorative circles */}
          <div className="absolute top-6 right-6 w-20 h-20 rounded-full border border-white/5" />
          <div className="absolute bottom-6 left-6 w-16 h-16 rounded-full border border-white/5" />
        </div>
      </div>

      {/* Content */}
      <div className={`${isReversed ? "lg:order-1" : ""}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <span className="text-xs font-semibold text-white/40 uppercase tracking-wider">
            0{index + 1}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-display">
          {service.title}
        </h3>
        <p className="text-white/60 leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Feature List */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-white/70">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
              {feature}
            </li>
          ))}
        </ul>

        <Link
          href={`/services/${service.id}`}
          className="group/link inline-flex items-center gap-2 text-secondary font-semibold hover:gap-3 transition-all duration-300"
        >
          Learn More
          <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
