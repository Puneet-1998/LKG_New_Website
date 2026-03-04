"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setHeaderVisible(true); },
      { threshold: 0.3 }
    );
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(next, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [next]);

  const resetInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(next, 5000);
  };

  return (
    <section className="relative py-24 bg-primary overflow-hidden">
      <div className="absolute inset-0 pattern-grid" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-1.5 bg-secondary/10 border border-secondary/20 rounded-full text-xs font-semibold text-secondary uppercase tracking-wider mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 font-display">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-lg text-white/60">
            Businesses across India trust us with their payment operations
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="max-w-4xl mx-auto">
          {/* Desktop: Show all cards, highlight current */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className={`relative p-8 rounded-2xl transition-all duration-500 cursor-pointer ${
                  index === current
                    ? "glass-card border-secondary/30 shadow-xl shadow-secondary/10 scale-[1.02]"
                    : "glass-card opacity-60 hover:opacity-80"
                }`}
                onClick={() => { setCurrent(index); resetInterval(); }}
              >
                <Quote className="w-8 h-8 text-secondary/30 mb-4" />
                <p className="text-sm text-white/70 leading-relaxed mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }, (_, i) => (
                    <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                  <p className="text-xs text-white/50">{testimonial.company}</p>
                  <p className="text-xs text-white/40">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile: Single card with navigation */}
          <div className="md:hidden">
            <div className="relative p-8 rounded-2xl glass-card border-secondary/20">
              <Quote className="w-10 h-10 text-secondary/30 mb-6" />
              <p className="text-base text-white/70 leading-relaxed mb-8">
                &ldquo;{TESTIMONIALS[current].quote}&rdquo;
              </p>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: TESTIMONIALS[current].rating }, (_, i) => (
                  <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                ))}
              </div>
              <div>
                <p className="font-semibold text-white">{TESTIMONIALS[current].name}</p>
                <p className="text-sm text-white/50">{TESTIMONIALS[current].company}</p>
                <p className="text-xs text-white/40">{TESTIMONIALS[current].location}</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() => { prev(); resetInterval(); }}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setCurrent(i); resetInterval(); }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === current ? "w-6 bg-secondary" : "bg-white/20"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => { next(); resetInterval(); }}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
