"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  Eye,
  Radio,
  Shield,
  Zap,
  BarChart3,
  Globe,
  Award,
} from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Counter } from "@/components/ui/Counter";
import { SplineViewer } from "@/components/ui/SplineViewer";

const capabilities = [
  {
    icon: Cpu,
    title: "Neural Processing",
    desc: "Onboard processors running real-time decision making at 120fps with sub-10ms latency across all motor systems.",
  },
  {
    icon: Eye,
    title: "360° Sensory Fusion",
    desc: "LiDAR, stereo vision, thermal imaging, and tactile feedback arrays working in perfect synchrony.",
  },
  {
    icon: Radio,
    title: "Mesh Communication",
    desc: "Fleet-wide coordination over encrypted mesh networks with zero single-point failure architecture.",
  },
  {
    icon: Shield,
    title: "Safety-First Design",
    desc: "Triple-redundant emergency stop, force-limiting joints, and predictive collision avoidance built at hardware level.",
  },
];

const robotModels = [
  {
    name: "ATLAS-7",
    type: "Humanoid Labor",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80",
    specs: ["2.1m Height", "180kg Payload", "8hr Runtime"],
    status: "Production",
  },
  {
    name: "HELIX-3",
    type: "Precision Assembly",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
    specs: ["±0.01mm Precision", "6-Axis DOF", "IP67 Rated"],
    status: "Flagship",
  },
  {
    name: "SCOUT-X",
    type: "Autonomous Navigation",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&q=80",
    specs: ["All-terrain", "72hr Battery", "30km Range"],
    status: "New",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// SplineScrollWrapper
//
// Problem:  Spline captures ALL pointer events including wheel, which
//           prevents the page from scrolling when the mouse is over the 3D.
//
// Solution: Listen to "wheel" events on the wrapper div and forward them
//           to window.scrollBy so the page scrolls normally, while Spline
//           still receives mousemove / mousedown for its own 3D interactions.
// ─────────────────────────────────────────────────────────────────────────────
function SplineScrollWrapper({ url }: { url: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      // Forward the scroll delta to the document so the page scrolls
      window.scrollBy({ top: e.deltaY, behavior: "auto" });
    };

    // passive:true — we don't prevent default, so Spline still gets the event
    el.addEventListener("wheel", onWheel, { passive: true });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 w-full h-full">
      <SplineViewer url={url} />
    </div>
  );
}

export default function Home() {
  const heroTextRef = useRef<HTMLDivElement>(null);

  // Subtle parallax on hero TEXT only — Spline container is never touched
  useEffect(() => {
    const onScroll = () => {
      if (!heroTextRef.current) return;
      const y = window.scrollY;
      heroTextRef.current.style.transform = `translateY(${y * 0.2}px)`;
      heroTextRef.current.style.opacity = `${Math.max(0, 1 - y * 0.002)}`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-void">

      {/* ══════════════════════════════════════════════════════════
          HERO
          Z-index stack (lowest → highest):
            0  grid-bg texture
            10 Spline 3D (pointer-events-auto for interaction)
            20 decorative overlays / scan-line (pointer-events-none)
            30 hero text card (pointer-events-auto so links work)
            40 scroll cue
      ══════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">

        {/* z-0 — grid texture */}
        <div className="absolute inset-0 grid-bg pointer-events-none z-0" />

        {/* z-10 — Spline 3D on the right half
            • pointer-events-auto  → mouse hover / drag works in Spline
            • SplineScrollWrapper  → wheel events forwarded to page so scroll works */}
        <div
          className="
            absolute inset-y-0 right-0
            w-full md:w-[58%] lg:w-[55%]
            z-10
          "
        >
          {/* Left blend — hides hard edge between left content and 3D */}
          <div className="absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-void to-transparent z-20 pointer-events-none" />
          {/* Top + bottom vignette */}
          <div className="absolute inset-x-0 top-0    h-40 bg-gradient-to-b from-void to-transparent z-20 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent z-20 pointer-events-none" />

          <SplineScrollWrapper url="https://prod.spline.design/qYulWWH5Tx8G0t5L/scene.splinecode" />
        </div>

        {/* z-20 — scan-line / decorative, purely visual */}
        <div className="absolute inset-0 scan-effect pointer-events-none z-20" />

        {/* z-30 — hero text (left column)
            Outer shell is pointer-events-none so the Spline area behind it
            is still interactive where the two overlap.
            The inner text card re-enables pointer-events for CTA links. */}
        <div className="absolute inset-0 z-30 pointer-events-none flex items-center">
          <div className="w-full max-w-7xl mx-auto px-6 lg:px-16 pt-28 pb-24">

            <div
              ref={heroTextRef}
              className="
                pointer-events-auto
                w-full max-w-[500px] lg:max-w-[540px]
              "
              style={{ willChange: "transform, opacity" }}
            >
              {/* Eyebrow label */}
              <div className="flex items-center gap-3 mb-8 animate-fade-up">
                <div className="tag-accent">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  Next-Gen Physical Robotics
                </div>
              </div>

              {/* Main headline — clamp keeps it from wrapping awkwardly */}
              <h1
                className="
                  font-display
                  text-[clamp(52px,7vw,114px)]
                  leading-[0.88]
                  tracking-tight
                  text-white
                  mb-6
                  whitespace-nowrap
                  animate-fade-up [animation-delay:100ms]
                "
              >
                <span className="block">THE</span>
                <span className="block text-gradient-accent glow-text-accent">
                  MACHINES
                </span>
                <span className="block">ARE HERE.</span>
              </h1>

              {/* Sub-copy */}
              <p className="font-body text-chrome-dim text-base lg:text-[17px] leading-relaxed mb-10 animate-fade-up [animation-delay:200ms]">
                Physical robots engineered at the intersection of precision
                mechanics, real-time AI, and industrial durability. Built for
                the era when silicon meets steel.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-4 mb-14 animate-fade-up [animation-delay:300ms]">
                <Link href="/showcase" className="btn-primary">
                  <span>Explore Systems</span>
                </Link>
                <Link href="/technology" className="btn-secondary">
                  See Technology
                </Link>
              </div>

              {/* Micro stats */}
              <div className="flex flex-wrap gap-8 animate-fade-up [animation-delay:400ms]">
                {[
                  { val: 340, suf: "+",   label: "Robots Deployed"   },
                  { val: 99,  suf: ".8%", label: "Uptime Guaranteed" },
                  { val: 47,  suf: "",    label: "Industries Served" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="font-display text-4xl text-accent">
                      <Counter end={s.val} suffix={s.suf} />
                    </div>
                    <div className="font-mono text-[11px] text-chrome/50 tracking-widest uppercase mt-1">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* z-40 — scroll cue */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 animate-float pointer-events-none">
          <span className="font-mono text-[10px] text-chrome/40 tracking-[0.3em] uppercase">
            Scroll
          </span>
          <ChevronDown size={16} className="text-accent animate-bounce" />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          TICKER
      ══════════════════════════════════════════════════════════ */}
      <div className="relative border-y border-accent/10 bg-steel/20 overflow-hidden py-4">
        <div className="flex animate-[dataStream_20s_linear_infinite] gap-16 whitespace-nowrap w-max">
          {[...Array(3)].map((_, rep) =>
            [
              "LOCOMOTION SYSTEMS",
              "PRECISION MANIPULATION",
              "AUTONOMOUS NAVIGATION",
              "FORCE-FEEDBACK CONTROL",
              "REAL-TIME VISION",
              "FLEET COORDINATION",
              "TERRAIN ADAPTATION",
              "PREDICTIVE MAINTENANCE",
            ].map((text, i) => (
              <span
                key={`${rep}-${i}`}
                className="font-heading text-xs tracking-[0.25em] text-chrome/30 flex items-center gap-16"
              >
                {text}
                <span className="text-accent/40">◆</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          CAPABILITIES
      ══════════════════════════════════════════════════════════ */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/4 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
          <AnimateOnScroll className="text-center mb-16">
            <div className="section-label mb-4">Core Capabilities</div>
            <h2 className="font-display text-[clamp(40px,6vw,80px)] text-white leading-tight">
              BUILT FROM THE
              <span className="text-gradient-accent"> GROUND UP</span>
            </h2>
            <p className="text-chrome-dim mt-4 max-w-2xl mx-auto font-body">
              Every system designed with a single obsession — making physical
              robots that perform flawlessly in the real world, not just the lab.
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map(({ icon: Icon, title, desc }, i) => (
              <AnimateOnScroll key={title} delay={i * 100} direction="up">
                <div className="card-premium p-7 h-full corner-bracket group">
                  <div className="mb-5">
                    <div className="w-12 h-12 bg-accent/8 border border-accent/15 flex items-center justify-center mb-5 group-hover:bg-accent/15 group-hover:border-accent/30 transition-all duration-300">
                      <Icon size={22} className="text-accent" />
                    </div>
                    <h3 className="font-heading text-sm tracking-wider text-white mb-3">
                      {title}
                    </h3>
                    <p className="font-body text-chrome-dim text-sm leading-relaxed">
                      {desc}
                    </p>
                  </div>
                  <div className="line-accent mt-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          ROBOT MODELS
      ══════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-abyss relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <AnimateOnScroll direction="left">
              <div className="section-label mb-4">Robot Systems</div>
              <h2 className="font-display text-[clamp(40px,6vw,80px)] text-white leading-tight">
                THE FLEET
              </h2>
            </AnimateOnScroll>
            <AnimateOnScroll direction="right">
              <Link
                href="/showcase"
                className="flex items-center gap-2 font-heading text-xs tracking-widest text-accent hover:gap-4 transition-all duration-300 uppercase"
              >
                View All Systems <ArrowRight size={14} />
              </Link>
            </AnimateOnScroll>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {robotModels.map(({ name, type, image, specs, status }, i) => (
              <AnimateOnScroll key={name} delay={i * 120} direction="up">
                <div className="group relative bg-steel/30 border border-chrome/8 overflow-hidden hover:border-accent/25 transition-all duration-500 hover:-translate-y-2">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <span
                        className={`font-mono text-[10px] tracking-widest px-3 py-1 uppercase border ${
                          status === "Flagship"
                            ? "text-plasma border-plasma/30 bg-plasma/10"
                            : status === "New"
                            ? "text-neon-green border-neon-green/30 bg-neon-green/10"
                            : "text-accent border-accent/20 bg-accent/8"
                        }`}
                      >
                        {status}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="section-label mb-1">{type}</div>
                    <h3 className="font-heading text-xl tracking-widest text-white mb-4 group-hover:text-gradient-accent transition-all">
                      {name}
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {specs.map((spec) => (
                        <span
                          key={spec}
                          className="font-mono text-[10px] text-chrome/50 border border-chrome/10 px-2 py-1"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/showcase"
                      className="flex items-center gap-2 font-heading text-[11px] text-accent tracking-widest hover:gap-4 transition-all uppercase"
                    >
                      Specs &amp; Details <ArrowRight size={12} />
                    </Link>
                  </div>

                  <div className="h-0.5 bg-gradient-to-r from-accent via-plasma to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          STATS
      ══════════════════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden border-y border-accent/8">
        <div className="absolute inset-0 bg-radial-glow pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Globe,     val: 47,  suf: "+",   label: "Countries Active", color: "accent" },
              { icon: BarChart3, val: 340, suf: "+",   label: "Systems Deployed", color: "plasma" },
              { icon: Zap,       val: 99,  suf: ".8%", label: "Uptime Rate",      color: "accent" },
              { icon: Award,     val: 12,  suf: "",    label: "Industry Awards",  color: "plasma" },
            ].map(({ icon: Icon, val, suf, label, color }, i) => (
              <AnimateOnScroll key={label} delay={i * 100} className="text-center">
                <div
                  className={`w-12 h-12 mx-auto mb-4 border flex items-center justify-center ${
                    color === "accent"
                      ? "border-accent/20 bg-accent/5 text-accent"
                      : "border-plasma/20 bg-plasma/5 text-plasma"
                  }`}
                >
                  <Icon size={20} />
                </div>
                <div
                  className={`stat-number text-5xl lg:text-6xl ${
                    color === "accent" ? "text-accent" : "text-plasma"
                  }`}
                >
                  <Counter end={val} suffix={suf} />
                </div>
                <div className="font-mono text-[11px] text-chrome/40 tracking-widest uppercase mt-2">
                  {label}
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

     
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-steel/10 to-void pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <AnimateOnScroll>
            <div className="section-label mb-6">Ready to Deploy?</div>
            <h2 className="font-display text-[clamp(48px,8vw,100px)] text-white leading-tight mb-6">
              THE FUTURE
              <span className="block text-gradient-accent">DOESN&apos;T WAIT.</span>
            </h2>
            <p className="font-body text-chrome-dim text-lg mb-10 max-w-xl mx-auto">
              Schedule a live demonstration with our engineering team and see
              what precision robotic systems can do for your operations.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                <span>Request Demo</span>
              </Link>
              <Link href="/showcase" className="btn-secondary">
                Browse Systems
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

    </div>
  );
}