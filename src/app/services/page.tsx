import Link from "next/link";
import {
  ArrowRight,
  Package,
  Wrench,
  BookOpen,
  HeadphonesIcon,
  BarChart3,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export const metadata = {
  title: "Services — ROBOTICA",
  description:
    "From deployment and integration to training and 24/7 support — ROBOTICA's full service ecosystem keeps your robot fleet operating at peak performance.",
};

const services = [
  {
    icon: Package,
    title: "System Deployment",
    price: "From €45,000",
    desc: "Full turnkey deployment — from site survey and environment mapping to final commissioning and acceptance testing.",
    includes: [
      "On-site environment audit",
      "Custom configuration & calibration",
      "Safety certification walkthrough",
      "Operator training — 16 hours",
      "90-day remote monitoring included",
    ],
    highlight: false,
  },
  {
    icon: Wrench,
    title: "Maintenance & Uptime",
    price: "From €2,800 / mo",
    desc: "Preventive maintenance schedules, remote diagnostics, and guaranteed response SLAs. Keep your fleet at 99.8% uptime.",
    includes: [
      "Monthly predictive maintenance checks",
      "Remote telemetry monitoring 24/7",
      "4-hour on-site response SLA",
      "Spare parts pool allocation",
      "Annual full overhaul included",
    ],
    highlight: true,
  },
  {
    icon: BarChart3,
    title: "Fleet Analytics",
    price: "From €890 / mo",
    desc: "Real-time fleet intelligence dashboard — utilization, performance trends, predictive failure alerts, and ROI reporting.",
    includes: [
      "Live fleet performance dashboard",
      "Predictive maintenance alerts",
      "Utilization & efficiency reports",
      "Custom KPI reporting",
      "API access for ERP integration",
    ],
    highlight: false,
  },
  {
    icon: BookOpen,
    title: "Operator Training",
    price: "From €3,500",
    desc: "Structured training programs for operators, supervisors, and maintenance engineers — on-site or at our Berlin facility.",
    includes: [
      "Operator certification Level 1 & 2",
      "Maintenance engineer certification",
      "Simulation lab access for practice",
      "Digital training materials",
      "Annual recertification included",
    ],
    highlight: false,
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Expert Support",
    price: "Included / Enhanced",
    desc: "Human robotics engineers available around the clock — not chatbots. Real expertise, real solutions, fast.",
    includes: [
      "24/7 phone and video support",
      "Dedicated account engineer",
      "Priority ticket queue",
      "Remote diagnostics & patching",
      "Quarterly review calls",
    ],
    highlight: false,
  },
  {
    icon: Layers,
    title: "Custom Integration",
    price: "Scoped on request",
    desc: "Bespoke robot configurations and software integrations for unique operational requirements, built with your team.",
    includes: [
      "Full requirements analysis",
      "Custom hardware configuration",
      "Proprietary software integration",
      "Extended testing protocols",
      "Long-term engineering partnership",
    ],
    highlight: false,
  },
];

const industries = [
  { name: "Automotive",    uses: "Assembly · Quality Inspection · Material Handling" },
  { name: "Logistics",     uses: "Warehouse Picking · Sorting · Last-Mile Delivery"  },
  { name: "Construction",  uses: "Site Inspection · Rebar Placement · Surveying"     },
  { name: "Healthcare",    uses: "Sterile Supply · Patient Transport · Lab Automation"},
  { name: "Agriculture",   uses: "Harvest · Phenotyping · Precision Spraying"        },
  { name: "Defence",       uses: "ISR Missions · EOD Support · Perimeter Security"   },
];

const processSteps = [
  { step: "01", title: "Discovery Call",     desc: "We map your environment, goals, and operational constraints." },
  { step: "02", title: "Custom Proposal",    desc: "Tailored system and service package with transparent pricing." },
  { step: "03", title: "Deployment",         desc: "Our engineers handle everything — site prep to commissioning." },
  { step: "04", title: "Ongoing Partnership",desc: "Monitoring, maintenance, and growth — for the full lifecycle."  },
];

export default function Services() {
  return (
    <div className="bg-void pt-20">

      {/* ══════════════════════════════ HERO ══════════════════════════════ */}
      <section className="relative py-28 overflow-hidden border-b border-accent/10">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-glow pointer-events-none" />

        {/* Accent blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
          <div className="max-w-4xl mx-auto text-center">
            <AnimateOnScroll>
              <div className="section-label mb-5">Full-Cycle Partnership</div>

              <h1 className="font-display text-[clamp(64px,9vw,120px)] leading-[0.88] tracking-tight text-white mb-8">
                OUR
                <span className="text-gradient-accent glow-text-accent block">
                  SERVICES
                </span>
              </h1>

              <p className="font-body text-chrome-dim text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
                Deploying a physical robot system is only the beginning. Our
                service ecosystem ensures your fleet operates at peak
                performance from day one to year ten.
              </p>
            </AnimateOnScroll>

            {/* Quick trust bar */}
            <AnimateOnScroll delay={200}>
              <div className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-12 border-t border-chrome/8">
                {[
                  "99.8% Fleet Uptime SLA",
                  "4-Hour On-Site Response",
                  "24/7 Human Support",
                  "340+ Deployments",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-accent flex-shrink-0" />
                    <span className="font-mono text-[11px] text-chrome/60 tracking-widest uppercase whitespace-nowrap">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════ SERVICES GRID ══════════════════════════════ */}
      <section className="py-28 relative">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
          {/* Section header */}
          <AnimateOnScroll className="mb-14">
            <div className="section-label mb-3">Service Packages</div>
            <h2 className="font-display text-[clamp(36px,5vw,68px)] text-white leading-tight">
              WHAT WE OFFER
            </h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, price, desc, includes, highlight }, i) => (
              <AnimateOnScroll key={title} delay={i * 70} direction="up">
                <div
                  className={`relative flex flex-col h-full border transition-all duration-500 group ${
                    highlight
                      ? "bg-gradient-to-b from-accent/10 to-steel/40 border-accent/35 shadow-[0_0_40px_rgba(0,255,163,0.06)]"
                      : "card-premium border-chrome/8 hover:border-accent/20"
                  }`}
                >
                  {/* Top accent line for highlighted card */}
                  {highlight && (
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
                  )}

                  {/* Most popular badge */}
                  {highlight && (
                    <div className="absolute -top-3.5 left-6">
                      <span className="tag-accent text-[10px] shadow-lg">
                        ◆ Most Popular
                      </span>
                    </div>
                  )}

                  <div className="p-7 flex flex-col h-full">
                    {/* Icon + price */}
                    <div className="flex items-start justify-between mb-5">
                      <div
                        className={`w-11 h-11 border flex items-center justify-center flex-shrink-0 ${
                          highlight
                            ? "bg-accent/15 border-accent/30 text-accent"
                            : "bg-chrome/5 border-chrome/10 text-chrome-dim group-hover:border-accent/20 group-hover:text-accent transition-all duration-300"
                        }`}
                      >
                        <Icon size={20} />
                      </div>
                      <span className="font-mono text-[11px] text-chrome/40 tracking-widest uppercase text-right leading-tight max-w-[140px]">
                        {price}
                      </span>
                    </div>

                    {/* Title + desc */}
                    <h3
                      className={`font-heading text-base tracking-wider mb-3 ${
                        highlight ? "text-white" : "text-white"
                      }`}
                    >
                      {title}
                    </h3>
                    <p className="font-body text-chrome-dim text-sm leading-relaxed mb-6">
                      {desc}
                    </p>

                    {/* Divider */}
                    <div className="h-px bg-chrome/8 mb-5" />

                    {/* Includes list */}
                    <ul className="flex flex-col gap-2.5 mb-8 flex-1">
                      {includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className={`w-1.5 h-1.5 rounded-full mt-[5px] flex-shrink-0 ${
                              highlight ? "bg-accent" : "bg-chrome/30"
                            }`}
                          />
                          <span className="font-body text-chrome-dim text-xs leading-relaxed">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <Link
                      href="/contact"
                      className={`mt-auto flex items-center gap-2 font-heading text-[11px] tracking-widest uppercase transition-all duration-300 hover:gap-4 w-fit ${
                        highlight
                          ? "text-accent"
                          : "text-chrome-dim hover:text-accent"
                      }`}
                    >
                      Get a Quote <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════ HOW IT WORKS ══════════════════════════════ */}
      <section className="py-24 bg-abyss relative overflow-hidden border-y border-chrome/5">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
          <AnimateOnScroll className="mb-14">
            <div className="section-label mb-3">The Process</div>
            <h2 className="font-display text-[clamp(36px,5vw,68px)] text-white leading-tight">
              HOW WE WORK
            </h2>
          </AnimateOnScroll>

          {/* Timeline row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
            {processSteps.map(({ step, title, desc }, i) => (
              <AnimateOnScroll key={step} delay={i * 100} direction="up">
                <div className="relative flex flex-col p-7 border-l border-chrome/10 first:border-l-0 lg:first:border-l-0 group hover:bg-accent/3 transition-all duration-300">
                  {/* Step number */}
                  <div className="font-display text-[56px] leading-none text-chrome/8 group-hover:text-accent/15 transition-colors duration-300 mb-3 select-none">
                    {step}
                  </div>
                  <h3 className="font-heading text-sm tracking-wider text-white mb-2">
                    {title}
                  </h3>
                  <p className="font-body text-chrome-dim text-xs leading-relaxed">
                    {desc}
                  </p>
                  {/* Arrow connector — hide on last */}
                  {i < processSteps.length - 1 && (
                    <ArrowRight
                      size={14}
                      className="absolute top-7 right-4 text-accent/20 hidden lg:block"
                    />
                  )}
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════ INDUSTRIES ══════════════════════════════ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-1/2 right-0 w-[500px] h-[400px] bg-plasma/4 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
          <AnimateOnScroll className="mb-14">
            <div className="section-label mb-3">Industries We Serve</div>
            <h2 className="font-display text-[clamp(36px,5vw,68px)] text-white leading-tight">
              WHO WE WORK WITH
            </h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {industries.map(({ name, uses }, i) => (
              <AnimateOnScroll key={name} delay={i * 70} direction="up">
                <div className="card-premium p-6 group hover:border-accent/20 transition-all duration-300 flex items-start gap-5">
                  {/* Colored index dot */}
                  <div className="w-8 h-8 flex-shrink-0 border border-accent/20 bg-accent/6 flex items-center justify-center mt-0.5 group-hover:bg-accent/15 transition-colors duration-300">
                    <span className="font-mono text-[10px] text-accent/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading text-sm tracking-widest text-white mb-1.5 group-hover:text-accent transition-colors duration-300">
                      {name}
                    </h3>
                    <p className="font-mono text-[11px] text-chrome/45 tracking-wide leading-relaxed">
                      {uses}
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════ CTA ══════════════════════════════ */}
      <section className="py-32 relative overflow-hidden bg-abyss border-t border-chrome/5">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/3 to-transparent pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/6 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <AnimateOnScroll>
            <div className="section-label mb-6">Get Started</div>
            <h2 className="font-display text-[clamp(48px,7vw,90px)] text-white leading-[0.92] tracking-tight mb-6">
              LET'S BUILD
              <span className="text-gradient-accent glow-text-accent block">
                TOGETHER.
              </span>
            </h2>
            <p className="font-body text-chrome-dim text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Whether you're deploying one unit or a hundred, our team will
              build the right service package for your scale and timeline.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                <span>Contact Our Team</span>
              </Link>
              <Link href="/showcase" className="btn-secondary">
                Browse Systems
              </Link>
            </div>

            {/* Reassurance */}
            <p className="font-mono text-[11px] text-chrome/30 tracking-widest uppercase mt-8">
              No commitment · Response within 24 hours
            </p>
          </AnimateOnScroll>
        </div>
      </section>

    </div>
  );
}