"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock, CheckCircle } from "lucide-react";
import { COMPANY } from "@/lib/constants";

export default function ContactPage() {
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    // Simulate form submission
    setTimeout(() => {
      setFormState("sent");
      setFormData({ name: "", email: "", phone: "", company: "", service: "", message: "" });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
        <div className="absolute inset-0 pattern-grid" />
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-secondary/10 rounded-full blur-[128px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-secondary/10 border border-secondary/20 rounded-full text-xs font-semibold text-secondary uppercase tracking-wider mb-6">
              Contact Us
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 font-display leading-tight">
              Let&apos;s Build Something{" "}
              <span className="gradient-text">Great Together</span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed">
              Have a question, need a demo, or ready to get started?
              Our team is here to help you find the right payment solution.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 font-display">
                  Get in Touch
                </h2>
                <p className="text-white/60 leading-relaxed">
                  Reach out to us through any of these channels. We typically
                  respond within 24 hours on business days.
                </p>
              </div>

              <div className="space-y-6">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-4 p-5 rounded-xl glass-card hover:border-secondary/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0 group-hover:bg-secondary/20 transition-colors">
                    <Mail className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">Email</p>
                    <p className="text-sm text-white/60">{COMPANY.email}</p>
                  </div>
                </a>

                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="flex items-start gap-4 p-5 rounded-xl glass-card hover:border-secondary/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0 group-hover:bg-secondary/20 transition-colors">
                    <Phone className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">Phone</p>
                    <p className="text-sm text-white/60">{COMPANY.phone}</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-5 rounded-xl glass-card">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">Head Office</p>
                    <p className="text-sm text-white/60">{COMPANY.headquarters.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-xl glass-card">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">Branch Office</p>
                    <p className="text-sm text-white/60">{COMPANY.secondaryOffice.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-xl glass-card">
                  <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">Support Hours</p>
                    <p className="text-sm text-white/60">24/7 — 200+ team members ready to help</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="p-8 sm:p-10 rounded-2xl glass-card">
                <h2 className="text-xl font-bold text-white mb-6 font-display">
                  Send Us a Message
                </h2>

                {formState === "sent" ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-8 h-8 text-success" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-white/60 mb-6">
                      We&apos;ll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setFormState("idle")}
                      className="text-secondary font-semibold text-sm hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-white/70 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-secondary/50 focus:ring-1 focus:ring-secondary/50 outline-none transition-all text-sm"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-white/70 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-secondary/50 focus:ring-1 focus:ring-secondary/50 outline-none transition-all text-sm"
                          placeholder="you@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-white/70 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-secondary/50 focus:ring-1 focus:ring-secondary/50 outline-none transition-all text-sm"
                          placeholder="+91 98290 XXXXX"
                        />
                      </div>
                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-white/70 mb-2">
                          Company Name
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-secondary/50 focus:ring-1 focus:ring-secondary/50 outline-none transition-all text-sm"
                          placeholder="Your company"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-white/70 mb-2">
                        Service Interested In
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-secondary/50 focus:ring-1 focus:ring-secondary/50 outline-none transition-all text-sm"
                      >
                        <option value="" className="bg-primary">Select a service</option>
                        <option value="fastag" className="bg-primary">FASTag Solutions</option>
                        <option value="digital-payments" className="bg-primary">Digital Payments</option>
                        <option value="qr-payments" className="bg-primary">QR Code Payments</option>
                        <option value="bill-payments" className="bg-primary">Bill Payment & Recharges</option>
                        <option value="card-payments" className="bg-primary">Card Payment Solutions</option>
                        <option value="payouts" className="bg-primary">Business Payouts</option>
                        <option value="other" className="bg-primary">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-white/70 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-secondary/50 focus:ring-1 focus:ring-secondary/50 outline-none transition-all text-sm resize-none"
                        placeholder="Tell us about your requirements..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formState === "sending"}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-secondary to-accent text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-secondary/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {formState === "sending" ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
