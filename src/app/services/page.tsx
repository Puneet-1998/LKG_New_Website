import type { Metadata } from "next";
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
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore LKG Infosolutions' complete suite of payment and billing services — FASTag, digital payments, QR codes, bill payments, card solutions, and business payouts.",
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Highway: Route,
  Smartphone,
  QrCode,
  Receipt,
  CreditCard,
  ArrowRightLeft,
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
        <div className="absolute inset-0 pattern-grid" />
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-secondary/10 rounded-full blur-[128px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-secondary/10 border border-secondary/20 rounded-full text-xs font-semibold text-secondary uppercase tracking-wider mb-6">
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 font-display leading-tight">
              Complete Payment{" "}
              <span className="gradient-text">Solutions Suite</span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed">
              Everything your business needs to accept, process, and manage
              payments — all on one powerful platform.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => {
              const Icon = ICON_MAP[service.icon] || Route;
              return (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  id={service.id}
                  className="group relative p-8 rounded-2xl glass-card hover:border-secondary/30 transition-all duration-500 hover:shadow-xl hover:shadow-secondary/5 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <span className="text-xs text-white/30 font-semibold">0{index + 1}</span>
                  <h3 className="text-xl font-bold text-white mb-3 mt-1 font-display">
                    {service.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-xs text-white/50">
                        <span className="w-1 h-1 rounded-full bg-secondary shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-2 text-secondary font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
