"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, ArrowRight } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const offices = [
  {
    city: "Berlin",
    label: "HQ & Engineering",
    address: "Invalidenstraße 112, 10115 Berlin, Germany",
    email: "hello@robotica.io",
    phone: "+49 30 1234 5678",
  },
  {
    city: "Singapore",
    label: "Asia Pacific",
    address: "1 Fusionopolis Way, #08-01, Singapore 138632",
    email: "apac@robotica.io",
    phone: "+65 6123 4567",
  },
  {
    city: "Detroit",
    label: "North America",
    address: "2550 W Grand Blvd, Detroit, MI 48208, USA",
    email: "us@robotica.io",
    phone: "+1 313 555 0100",
  },
];

const reasons = [
  "Request a live robot demonstration",
  "Get a deployment quote",
  "Discuss a custom robot configuration",
  "Service & maintenance inquiry",
  "Press & media",
  "Partnership & investment",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    reason: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1800);
  };

  const inputClass =
    "w-full bg-steel/40 border border-chrome/10 px-4 py-3.5 text-sm font-body text-chrome placeholder:text-chrome/25 focus:outline-none focus:border-accent/40 transition-colors duration-300";

  return (
    <div className="bg-void pt-20">
      {/* ═══ HERO ═══ */}
      <section className="py-20 relative overflow-hidden border-b border-accent/10">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute inset-0 bg-radial-glow" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll className="max-w-2xl">
            <div className="section-label mb-5">Get in Touch</div>
            <h1 className="font-display text-[clamp(56px,9vw,110px)] text-white leading-tight mb-6">
              LET'S
              <span className="text-gradient-accent block">TALK.</span>
            </h1>
            <p className="font-body text-chrome-dim text-lg leading-relaxed">
              Whether you're ready to deploy or just exploring what physical robots can do for your operation — our engineers want to hear from you. No sales scripts, just real conversations.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ═══ MAIN FORM + INFO ═══ */}
      <section className="py-20 relative">
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Info panel */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              <AnimateOnScroll direction="left">
                <div>
                  <div className="section-label mb-4">Contact Reasons</div>
                  <div className="flex flex-col gap-2">
                    {reasons.map((r) => (
                      <div
                        key={r}
                        className="flex items-center gap-3 py-2.5 border-b border-chrome/6 group"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-accent/30 group-hover:bg-accent transition-colors" />
                        <span className="font-body text-sm text-chrome-dim group-hover:text-chrome transition-colors">
                          {r}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>

              {/* Offices */}
              <AnimateOnScroll direction="left" delay={100}>
                <div>
                  <div className="section-label mb-5">Global Offices</div>
                  <div className="flex flex-col gap-5">
                    {offices.map(({ city, label, address, email, phone }) => (
                      <div
                        key={city}
                        className="card-premium p-5 group"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-heading text-sm tracking-wider text-white">
                            {city}
                          </span>
                          <span className="tag-accent text-[9px]">{label}</span>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex items-start gap-2.5">
                            <MapPin size={12} className="text-accent/60 mt-0.5 flex-shrink-0" />
                            <span className="font-mono text-[11px] text-chrome/50 leading-relaxed">
                              {address}
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <Mail size={12} className="text-accent/60 flex-shrink-0" />
                            <a
                              href={`mailto:${email}`}
                              className="font-mono text-[11px] text-chrome/50 hover:text-accent transition-colors"
                            >
                              {email}
                            </a>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <Phone size={12} className="text-accent/60 flex-shrink-0" />
                            <a
                              href={`tel:${phone}`}
                              className="font-mono text-[11px] text-chrome/50 hover:text-accent transition-colors"
                            >
                              {phone}
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <AnimateOnScroll direction="right">
                {submitted ? (
                  <div className="card-premium p-12 text-center border border-accent/20">
                    <div className="w-16 h-16 bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-6">
                      <Send size={24} className="text-accent" />
                    </div>
                    <h2 className="font-heading text-lg tracking-widest text-white mb-3">
                      MESSAGE RECEIVED
                    </h2>
                    <p className="font-body text-chrome-dim leading-relaxed max-w-sm mx-auto">
                      Our engineering team will be in touch within one business day. For urgent inquiries, call our Berlin HQ directly.
                    </p>
                    <div className="mt-8 line-accent" />
                    <p className="font-mono text-xs text-chrome/30 mt-4 tracking-widest">
                      CASE #{Math.random().toString(36).slice(2, 10).toUpperCase()} CREATED
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="card-premium p-8 border border-chrome/10">
                    <div className="section-label mb-6">Send a Message</div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="font-mono text-[10px] text-chrome/40 tracking-widest uppercase block mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[10px] text-chrome/40 tracking-widest uppercase block mb-2">
                          Company
                        </label>
                        <input
                          type="text"
                          placeholder="Acme Industries"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="font-mono text-[10px] text-chrome/40 tracking-widest uppercase block mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="you@company.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[10px] text-chrome/40 tracking-widest uppercase block mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          placeholder="+1 555 000 0000"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="font-mono text-[10px] text-chrome/40 tracking-widest uppercase block mb-2">
                        Reason for Contact *
                      </label>
                      <select
                        required
                        value={form.reason}
                        onChange={(e) => setForm({ ...form, reason: e.target.value })}
                        className={`${inputClass} cursor-pointer`}
                      >
                        <option value="" disabled>
                          Select a reason...
                        </option>
                        {reasons.map((r) => (
                          <option key={r} value={r} className="bg-void">
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-6">
                      <label className="font-mono text-[10px] text-chrome/40 tracking-widest uppercase block mb-2">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell us about your operational environment, fleet size, or any specific requirements..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full flex items-center justify-center gap-3"
                    >
                      <span>
                        {loading ? "Transmitting..." : "Send Message"}
                      </span>
                      {loading ? (
                        <div className="w-4 h-4 border border-current border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <ArrowRight size={14} />
                      )}
                    </button>

                    <p className="font-mono text-[10px] text-chrome/25 text-center mt-4 tracking-wider">
                      We respond within 1 business day. No spam, ever.
                    </p>
                  </form>
                )}
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
