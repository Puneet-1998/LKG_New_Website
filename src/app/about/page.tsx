import type { Metadata } from "next";
import { Building2, Target, Eye, Users, Calendar, MapPin, Award } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${COMPANY.name} — a leading payment solutions provider founded in ${COMPANY.founded}, headquartered in ${COMPANY.headquarters.city}, serving 18,000+ users across 20+ states.`,
};

const MILESTONES = [
  { year: "2020", title: "Company Founded", description: "LKG Infosolutions Private Limited incorporated in Sri Ganganagar, Rajasthan" },
  { year: "2021", title: "FASTag Launch", description: "Launched FASTag billing and payment services across Rajasthan" },
  { year: "2022", title: "Pan-India Expansion", description: "Expanded operations to 10+ states with digital payment solutions" },
  { year: "2023", title: "10,000+ Users", description: "Crossed 10,000 active users milestone with BBPS integration" },
  { year: "2024", title: "QR & Card Solutions", description: "Launched QR code payments and POS/mPOS card payment solutions" },
  { year: "2025", title: "20+ States", description: "Reached 18,000+ users across 20+ states with 200+ support team" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
        <div className="absolute inset-0 pattern-grid" />
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-secondary/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/3 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-[128px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-secondary/10 border border-secondary/20 rounded-full text-xs font-semibold text-secondary uppercase tracking-wider mb-6">
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 font-display leading-tight">
              Empowering Businesses with{" "}
              <span className="gradient-text">Seamless Payments</span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed max-w-2xl">
              Founded in {COMPANY.founded} in {COMPANY.headquarters.city}, {COMPANY.headquarters.state},{" "}
              LKG Infosolutions has grown to become a trusted payment solutions provider
              serving businesses across 20+ states in India.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 sm:p-10 rounded-2xl glass-card hover:border-secondary/30 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4 font-display">Our Mission</h2>
              <p className="text-white/60 leading-relaxed">
                To empower businesses of all sizes with seamless, secure, and affordable
                digital payment and billing solutions. We believe every business in India
                deserves access to modern payment infrastructure, regardless of their
                location or size.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-2xl glass-card hover:border-accent/30 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-blue-700 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4 font-display">Our Vision</h2>
              <p className="text-white/60 leading-relaxed">
                To be India&apos;s most trusted payment infrastructure provider, enabling
                frictionless digital transactions across every corner of the country.
                We envision a future where every business operates with the efficiency
                of digital payments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Details */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Building2, label: "CIN", value: COMPANY.cin },
              { icon: Calendar, label: "Founded", value: COMPANY.founded },
              { icon: MapPin, label: "Headquarters", value: `${COMPANY.headquarters.city}, ${COMPANY.headquarters.state}` },
              { icon: Users, label: "Directors", value: COMPANY.directors.join(" & ") },
            ].map((item) => (
              <div key={item.label} className="p-6 rounded-xl glass-card">
                <item.icon className="w-5 h-5 text-secondary mb-3" />
                <p className="text-xs text-white/40 uppercase tracking-wider mb-1">{item.label}</p>
                <p className="text-sm font-semibold text-white break-all">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-accent/10 border border-accent/20 rounded-full text-xs font-semibold text-blue-400 uppercase tracking-wider mb-4">
              Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-display">
              Growing <span className="gradient-text">Every Year</span>
            </h2>
          </div>

          <div className="relative max-w-3xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-secondary via-accent to-transparent" />

            <div className="space-y-12">
              {MILESTONES.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`relative flex items-start gap-8 ${
                    index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-secondary border-2 border-primary z-10" />

                  {/* Content */}
                  <div className={`ml-12 sm:ml-0 sm:w-1/2 ${index % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:pl-12"}`}>
                    <span className="inline-block px-3 py-1 bg-secondary/10 rounded-full text-xs font-bold text-secondary mb-2">
                      {milestone.year}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-2">{milestone.title}</h3>
                    <p className="text-sm text-white/50">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-display">
              Our <span className="gradient-text">Leadership</span>
            </h2>
            <p className="text-white/60">
              Meet the people driving LKG Infosolutions forward
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {COMPANY.directors.map((director) => (
              <div
                key={director}
                className="text-center p-8 rounded-2xl glass-card hover:border-secondary/30 transition-all duration-300 group"
              >
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-secondary to-accent mx-auto mb-6 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <span className="text-3xl font-bold text-white">
                    {director.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{director}</h3>
                <p className="text-sm text-white/50">Director</p>
                <div className="mt-4 flex items-center justify-center gap-1">
                  <Award className="w-4 h-4 text-secondary" />
                  <span className="text-xs text-white/40">Co-Founder</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
