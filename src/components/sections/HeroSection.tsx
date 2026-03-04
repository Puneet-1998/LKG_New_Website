"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronDown, Users, MapPin, Zap } from "lucide-react";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const children = section.querySelectorAll("[data-animate]");
    children.forEach((el, i) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = "0";
      setTimeout(() => {
        htmlEl.style.animation = `fade-in-up 0.7s ease-out ${i * 0.15}s forwards`;
      }, 100);
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-primary"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-[128px] animate-pulse-glow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[200px]" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 pattern-grid" />

        {/* Decorative Lines */}
        <svg className="absolute top-0 right-0 w-1/2 h-full opacity-10" viewBox="0 0 600 800" fill="none">
          <path d="M100 0 L600 400 L200 800" stroke="url(#heroGrad)" strokeWidth="1" />
          <path d="M200 0 L600 300 L300 800" stroke="url(#heroGrad)" strokeWidth="0.5" />
          <path d="M300 0 L600 200 L400 800" stroke="url(#heroGrad)" strokeWidth="0.5" />
          <defs>
            <linearGradient id="heroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E94560" />
              <stop offset="100%" stopColor="#0F3460" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <div>
            <div data-animate className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-8">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-sm text-white/80">Trusted by 18,000+ Businesses Across India</span>
            </div>

            <h1 data-animate className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6 font-display">
              Smart Payment &{" "}
              <span className="gradient-text">Billing Solutions</span>{" "}
              for Modern India
            </h1>

            <p data-animate className="text-lg sm:text-xl text-white/60 mb-10 max-w-xl leading-relaxed">
              FASTag, Digital Payments, QR Codes, Bill Payments — All on One Powerful Platform.
              Built for businesses that move fast.
            </p>

            <div data-animate className="flex flex-wrap gap-4 mb-12">
              <Link
                href="/contact"
                className="group px-8 py-4 bg-gradient-to-r from-secondary to-accent text-white rounded-xl font-semibold text-base hover:shadow-xl hover:shadow-secondary/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                Get Started
                <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </Link>
              <Link
                href="/services"
                className="px-8 py-4 border border-white/20 text-white rounded-xl font-semibold text-base hover:bg-white/10 transition-all duration-300"
              >
                Explore Services
              </Link>
            </div>

            {/* Floating Stats Badges */}
            <div data-animate className="flex flex-wrap gap-6">
              {[
                { icon: Users, label: "18K+ Users", color: "from-secondary/20 to-secondary/5" },
                { icon: MapPin, label: "20+ States", color: "from-accent/20 to-accent/5" },
                { icon: Zap, label: "Instant Processing", color: "from-success/20 to-success/5" },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r ${badge.color} border border-white/10`}
                >
                  <badge.icon className="w-4 h-4 text-white/80" />
                  <span className="text-sm font-medium text-white/80">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dashboard Illustration */}
          <div data-animate className="hidden lg:block relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main Dashboard Card */}
              <div className="absolute inset-4 rounded-3xl bg-gradient-to-br from-surface-dark to-primary border border-white/10 shadow-2xl overflow-hidden">
                {/* Dashboard Header */}
                <div className="p-6 border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-wider">Dashboard</p>
                      <p className="text-xl font-bold text-white mt-1">LKG Payments</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="p-6 space-y-4">
                  {/* Stats Row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                      <p className="text-xs text-white/40">Today&apos;s Volume</p>
                      <p className="text-lg font-bold text-white mt-1">&#8377;12.5L</p>
                      <p className="text-xs text-success mt-1">+12.5%</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                      <p className="text-xs text-white/40">Transactions</p>
                      <p className="text-lg font-bold text-white mt-1">1,247</p>
                      <p className="text-xs text-success mt-1">+8.3%</p>
                    </div>
                  </div>

                  {/* Mini Chart */}
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                    <p className="text-xs text-white/40 mb-3">Weekly Performance</p>
                    <div className="flex items-end gap-1.5 h-16">
                      {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-sm bg-gradient-to-t from-secondary to-accent opacity-60 hover:opacity-100 transition-opacity"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                    <div className="flex justify-between mt-2">
                      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                        <span key={i} className="text-[10px] text-white/30 flex-1 text-center">{d}</span>
                      ))}
                    </div>
                  </div>

                  {/* Recent Transactions */}
                  <div className="space-y-2">
                    <p className="text-xs text-white/40">Recent</p>
                    {[
                      { name: "FASTag Recharge", amount: "+&#8377;2,500", status: "success" },
                      { name: "UPI Collection", amount: "+&#8377;15,000", status: "success" },
                      { name: "Bill Payment", amount: "-&#8377;3,200", status: "pending" },
                    ].map((tx, i) => (
                      <div key={i} className="flex items-center justify-between py-2 px-3 rounded-lg bg-white/5">
                        <span className="text-xs text-white/70">{tx.name}</span>
                        <span
                          className={`text-xs font-medium ${tx.status === "success" ? "text-success" : "text-warning"}`}
                          dangerouslySetInnerHTML={{ __html: tx.amount }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-2 -right-2 px-4 py-2 rounded-xl bg-success/20 border border-success/30 animate-float">
                <p className="text-xs font-semibold text-success">&#10003; Payment Successful</p>
              </div>

              <div className="absolute -bottom-2 -left-2 px-4 py-2 rounded-xl bg-secondary/20 border border-secondary/30 animate-float-delayed">
                <p className="text-xs font-semibold text-secondary">&#9733; 99.9% Uptime</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-white/30" />
      </div>
    </section>
  );
}
