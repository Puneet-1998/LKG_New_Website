import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowLeft,
  Route,
  Smartphone,
  QrCode,
  Receipt,
  CreditCard,
  ArrowRightLeft,
  CheckCircle,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";
import CTASection from "@/components/sections/CTASection";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Highway: Route,
  Smartphone,
  QrCode,
  Receipt,
  CreditCard,
  ArrowRightLeft,
};

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) notFound();

  const Icon = ICON_MAP[service.icon] || Route;
  const currentIndex = SERVICES.findIndex((s) => s.id === slug);
  const prevService = currentIndex > 0 ? SERVICES[currentIndex - 1] : null;
  const nextService = currentIndex < SERVICES.length - 1 ? SERVICES[currentIndex + 1] : null;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
        <div className="absolute inset-0 pattern-grid" />
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-secondary/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/3 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-[128px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Services
          </Link>

          <div className="flex items-start gap-6 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center shrink-0">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-display">
                {service.title}
              </h1>
              <p className="text-lg text-white/60 leading-relaxed max-w-2xl">
                {service.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-10 font-display">
            Key Features
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-4 p-6 rounded-xl glass-card hover:border-secondary/20 transition-all"
              >
                <CheckCircle className="w-5 h-5 text-success shrink-0 mt-0.5" />
                <span className="text-white/80">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-10 font-display">
            How It Works
          </h2>

          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl">
            {[
              { step: "01", title: "Sign Up", desc: "Create your LKG Infosolutions account and complete verification" },
              { step: "02", title: "Configure", desc: "Set up your payment preferences, accounts, and integrations" },
              { step: "03", title: "Go Live", desc: "Start accepting and processing payments within minutes" },
            ].map((item) => (
              <div key={item.step} className="relative">
                <span className="text-6xl font-bold text-white/5">{item.step}</span>
                <h3 className="text-lg font-bold text-white mt-2 mb-2">{item.title}</h3>
                <p className="text-sm text-white/50">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation between services */}
      <section className="py-12 bg-surface-dark border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between">
            {prevService ? (
              <Link
                href={`/services/${prevService.id}`}
                className="group flex items-center gap-3 text-white/50 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                <div>
                  <p className="text-xs text-white/30">Previous</p>
                  <p className="text-sm font-semibold">{prevService.title}</p>
                </div>
              </Link>
            ) : <div />}
            {nextService ? (
              <Link
                href={`/services/${nextService.id}`}
                className="group flex items-center gap-3 text-right text-white/50 hover:text-white transition-colors"
              >
                <div>
                  <p className="text-xs text-white/30">Next</p>
                  <p className="text-sm font-semibold">{nextService.title}</p>
                </div>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
