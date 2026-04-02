import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Target, Users, Lightbulb, TrendingUp } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Counter } from "@/components/ui/Counter";
import { SplineViewer } from "@/components/ui/SplineViewer";

export const metadata = {
  title: "About — ROBOTICA",
  description: "Learn about ROBOTICA's mission to build the world's most capable physical robot systems for the industries of tomorrow.",
};

const values = [
  {
    icon: Target,
    title: "Precision Over Speed",
    desc: "Every component toleranced to microns. Every system validated over 100,000 cycles before deployment.",
  },
  {
    icon: Users,
    title: "Human-Robot Partnership",
    desc: "We build robots that augment human capability, not replace human judgment. Intelligence amplified.",
  },
  {
    icon: Lightbulb,
    title: "Open Innovation",
    desc: "Collaborating with research institutions and manufacturing partners to push the frontier of what's physically possible.",
  },
  {
    icon: TrendingUp,
    title: "Long-Term Reliability",
    desc: "Designed for 10-year operational life with modular upgrades. Robots that grow with your operations.",
  },
];

const team = [
  {
    name: "Dr. Amara Osei",
    role: "Chief Robotics Engineer",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&q=80",
    field: "Biomechanics & Locomotion",
  },
  {
    name: "Marcus Chen",
    role: "Head of Sensory Systems",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    field: "Computer Vision & LiDAR",
  },
  {
    name: "Yuki Tanaka",
    role: "Director of Manufacturing",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    field: "Precision Fabrication",
  },
  {
    name: "Rafael Santos",
    role: "Lead Software Architect",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    field: "Real-Time Control Systems",
  },
];

const milestones = [
  { year: "2018", event: "Founded in Berlin by three robotics PhDs" },
  { year: "2019", event: "First prototype: PROTO-1 achieved stable bipedal gait" },
  { year: "2020", event: "Seed round: €12M — began ATLAS-7 development" },
  { year: "2021", event: "First commercial deployment in automotive assembly" },
  { year: "2022", event: "HELIX-3 launched — sub-millimeter precision breakthrough" },
  { year: "2023", event: "Series B: €85M — expanded to 47 countries" },
  { year: "2024", event: "340+ active robot systems, 99.8% fleet uptime" },
  { year: "2025", event: "SCOUT-X unveiled at World Robotics Forum" },
];

export default function About() {
  return (
    <div className="bg-void pt-20">
      {/* ═══ HERO ═══ */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
          {/* Spline about scene */}
          <SplineViewer url="https://prod.spline.design/UT749tPuZ-lhDnge/scene.splinecode" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/80 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll className="max-w-2xl">
            <div className="section-label mb-5">About ROBOTICA</div>
            <h1 className="font-display text-[clamp(56px,9vw,110px)] text-white leading-tight mb-6">
              WE BUILD
              <span className="text-gradient-accent block">MACHINES</span>
              THAT MOVE.
            </h1>
            <p className="font-body text-chrome text-lg leading-relaxed mb-8">
              ROBOTICA is a deep-technology company engineering the world's most capable physical robot systems. We operate at the boundary of mechanical precision, embedded intelligence, and industrial scale — building machines that perform reliably in environments where failure is not an option.
            </p>
            <Link href="/showcase" className="btn-primary">
              <span className="flex items-center gap-2">
                View Our Robots <ArrowRight size={14} />
              </span>
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ═══ STATS BAR ═══ */}
      <div className="border-y border-accent/10 bg-abyss/80 py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { val: 7, suf: "+", label: "Years R&D" },
              { val: 340, suf: "+", label: "Deployed Units" },
              { val: 85, pre: "€", suf: "M", label: "Investment Raised" },
              { val: 140, suf: "+", label: "Team Members" },
            ].map(({ val, suf, pre = "", label }) => (
              <div key={label}>
                <div className="font-display text-4xl text-accent">
                  <Counter end={val} prefix={pre} suffix={suf} />
                </div>
                <div className="font-mono text-[11px] text-chrome/40 tracking-widest uppercase mt-1">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ MISSION ═══ */}
      <section id="mission" className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void via-steel/10 to-void" />
        <div className="absolute left-0 top-1/2 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -translate-y-1/2" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimateOnScroll direction="left">
              <div className="section-label mb-5">Our Mission</div>
              <h2 className="font-display text-[clamp(40px,5vw,72px)] text-white leading-tight mb-6">
                STEEL, SOFTWARE,
                <span className="text-gradient-plasma block">PURPOSE.</span>
              </h2>
              <p className="font-body text-chrome-dim leading-relaxed mb-5">
                The defining challenge of our generation is deploying physical intelligence at scale — robots capable of navigating complexity, adapting to change, and operating autonomously in the environments where human civilization runs: factories, logistics hubs, construction sites, and disaster zones.
              </p>
              <p className="font-body text-chrome-dim leading-relaxed">
                Our mission is to accelerate that deployment by building robot systems that are not theoretical marvels but practical workhorses — reliable, maintainable, and scalable across every industry that moves the world.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <div className="relative">
                <div className="absolute -inset-4 bg-accent/5 blur-2xl" />
                <div className="relative border border-accent/15 overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
                    alt="ROBOTICA engineering lab"
                    width={800}
                    height={520}
                    className="w-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                    <span className="tag-accent">Engineering Lab — Berlin HQ</span>
                    <span className="font-mono text-[10px] text-accent/60">EST. 2018</span>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ═══ VALUES ═══ */}
      <section className="py-24 bg-abyss relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll className="text-center mb-14">
            <div className="section-label mb-4">What We Stand For</div>
            <h2 className="font-display text-[clamp(36px,5vw,72px)] text-white">
              CORE VALUES
            </h2>
          </AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <AnimateOnScroll key={title} delay={i * 100}>
                <div className="card-premium p-6 h-full">
                  <div className="w-10 h-10 bg-plasma/10 border border-plasma/20 flex items-center justify-center mb-5">
                    <Icon size={18} className="text-plasma" />
                  </div>
                  <h3 className="font-heading text-sm tracking-wider text-white mb-3">
                    {title}
                  </h3>
                  <p className="font-body text-chrome-dim text-sm leading-relaxed">
                    {desc}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TIMELINE ═══ */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll className="text-center mb-16">
            <div className="section-label mb-4">Our Journey</div>
            <h2 className="font-display text-[clamp(36px,5vw,72px)] text-white">
              MILESTONES
            </h2>
          </AnimateOnScroll>

          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-accent/20 to-transparent hidden lg:block" />

            <div className="flex flex-col gap-8">
              {milestones.map(({ year, event }, i) => (
                <AnimateOnScroll
                  key={year}
                  delay={i * 80}
                  direction={i % 2 === 0 ? "left" : "right"}
                >
                  <div
                    className={`relative flex items-center gap-6 ${
                      i % 2 === 0
                        ? "lg:justify-end lg:pr-[calc(50%+32px)]"
                        : "lg:justify-start lg:pl-[calc(50%+32px)]"
                    }`}
                  >
                    {/* Node */}
                    <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 w-4 h-4 border-2 border-accent bg-void" />

                    <div className="card-premium p-5 max-w-sm w-full">
                      <div className="font-display text-3xl text-accent mb-1">
                        {year}
                      </div>
                      <p className="font-body text-chrome-dim text-sm leading-relaxed">
                        {event}
                      </p>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TEAM ═══ */}
      <section id="team" className="py-24 bg-abyss relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll className="text-center mb-14">
            <div className="section-label mb-4">Leadership</div>
            <h2 className="font-display text-[clamp(36px,5vw,72px)] text-white">
              THE TEAM
            </h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(({ name, role, image, field }, i) => (
              <AnimateOnScroll key={name} delay={i * 100}>
                <div className="group card-premium overflow-hidden">
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-void/80 to-transparent" />
                  </div>
                  <div className="p-5">
                    <div className="section-label mb-1">{field}</div>
                    <h3 className="font-heading text-sm tracking-wider text-white mb-1">
                      {name}
                    </h3>
                    <p className="font-body text-chrome-dim text-xs">{role}</p>
                  </div>
                  <div className="h-0.5 bg-gradient-to-r from-accent to-plasma transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
