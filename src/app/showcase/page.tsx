import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SplineViewer } from "@/components/ui/SplineViewer";

export const metadata = {
  title: "Showcase — ROBOTICA Robot Systems",
  description: "Explore ROBOTICA's complete fleet of physical robot systems — from humanoid labor to precision assembly and autonomous navigation units.",
};

const robots = [
  {
    id: "atlas-7",
    name: "ATLAS-7",
    type: "Humanoid Labor System",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900&q=80",
    status: "Production",
    statusColor: "accent",
    headline: "The definitive heavy-labor humanoid, built to operate where machines couldn't and humans shouldn't.",
    description: "ATLAS-7 brings human-scale dexterity to industrial environments. With 28 degrees of freedom, hydraulic actuation, and onboard terrain mapping, it navigates complex environments with zero prior mapping requirements.",
    specs: [
      { label: "Height", value: "2.1 m" },
      { label: "Max Payload", value: "180 kg" },
      { label: "Battery Life", value: "8 hours" },
      { label: "Joint DOF", value: "28" },
      { label: "Max Speed", value: "8.5 km/h" },
      { label: "IP Rating", value: "IP65" },
    ],
    features: [
      "Real-time terrain adaptation",
      "Voice + gesture command interface",
      "Force-limited safe-stop at 10ms",
      "Remote teleoperation fallback",
    ],
    color: "accent",
  },
  {
    id: "helix-3",
    name: "HELIX-3",
    type: "Precision Assembly System",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80",
    status: "Flagship",
    statusColor: "plasma",
    headline: "Micron-level accuracy. Millisecond repeatability. The gold standard of robotic assembly.",
    description: "HELIX-3 redefines what's possible in precision manufacturing. Six-axis articulated arm with integrated vision system capable of part identification, alignment, and assembly with ±0.01mm tolerance across continuous operation.",
    specs: [
      { label: "Precision", value: "±0.01 mm" },
      { label: "Reach", value: "1,450 mm" },
      { label: "Axes", value: "6-DOF" },
      { label: "Cycle Rate", value: "0.4s" },
      { label: "Max Load", value: "25 kg" },
      { label: "IP Rating", value: "IP67" },
    ],
    features: [
      "Embedded stereo vision with AI part recognition",
      "Real-time adaptive path planning",
      "Force/torque sensing in all axes",
      "Industry 4.0 protocol compatible",
    ],
    color: "plasma",
  },
  {
    id: "scout-x",
    name: "SCOUT-X",
    type: "Autonomous Navigation Unit",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=900&q=80",
    status: "New",
    statusColor: "neon-green",
    headline: "30km operational range. Zero-infrastructure deployment. Any terrain, any weather.",
    description: "SCOUT-X is the autonomous navigation platform for environments where communication is limited and terrain is unpredictable. Built for logistics, inspection, and search-and-rescue missions in extreme conditions.",
    specs: [
      { label: "Range", value: "30 km" },
      { label: "Battery", value: "72 hours" },
      { label: "Top Speed", value: "18 km/h" },
      { label: "Climb Grade", value: "45°" },
      { label: "Payload", value: "40 kg" },
      { label: "IP Rating", value: "IP68" },
    ],
    features: [
      "LiDAR + thermal + RGB fusion mapping",
      "Offline-capable autonomous navigation",
      "Satellite + mesh network comms",
      "Self-righting capability from 180° rollover",
    ],
    color: "accent",
  },
];

export default function Showcase() {
  return (
    <div className="bg-void pt-20">
      {/* ═══ HERO ═══ */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-steel/10 to-void" />

        {/* Spline showcase model */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-40 pointer-events-none">
          <SplineViewer url="https://prod.spline.design/hCpwa5QpkXObulPI/scene.splinecode" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/70 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll className="max-w-2xl">
            <div className="section-label mb-5">Robot Showcase</div>
            <h1 className="font-display text-[clamp(56px,9vw,110px)] text-white leading-tight mb-6">
              THE
              <span className="text-gradient-accent block">FLEET.</span>
            </h1>
            <p className="font-body text-chrome-dim text-lg leading-relaxed">
              Three purpose-built robot systems, each engineered to dominate a specific operational environment. Explore specifications, see real deployments, and find the system that fits your mission.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ═══ ROBOT CARDS ═══ */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-24">
          {robots.map(
            (
              { name, type, image, status, statusColor, headline, description, specs, features, color },
              i
            ) => (
              <AnimateOnScroll key={name} delay={0}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    i % 2 === 1 ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  {/* Image */}
                  <div className={`relative ${i % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <div className="absolute -inset-4 bg-accent/3 blur-2xl" />
                    <div className="relative border border-chrome/10 overflow-hidden group">
                      <Image
                        src={image}
                        alt={name}
                        width={900}
                        height={600}
                        className="w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 aspect-[3/2]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-void/50 to-transparent" />
                      {/* Corner brackets deco */}
                      <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-accent/60" />
                      <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-accent/60" />
                      <div className="absolute top-4 right-4">
                        <span
                          className={`font-mono text-[10px] tracking-widest px-3 py-1 uppercase border ${
                            statusColor === "plasma"
                              ? "text-plasma border-plasma/30 bg-plasma/10"
                              : statusColor === "neon-green"
                              ? "text-neon-green border-neon-green/30 bg-neon-green/10"
                              : "text-accent border-accent/20 bg-accent/8"
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                    <div className="section-label mb-3">{type}</div>
                    <h2 className="font-display text-[clamp(48px,7vw,88px)] text-white leading-none mb-4">
                      {name}
                    </h2>
                    <p
                      className={`font-heading text-sm tracking-wider mb-4 ${
                        color === "plasma" ? "text-plasma" : "text-accent"
                      }`}
                    >
                      {headline}
                    </p>
                    <p className="font-body text-chrome-dim text-sm leading-relaxed mb-8">
                      {description}
                    </p>

                    {/* Specs grid */}
                    <div className="grid grid-cols-3 gap-3 mb-8">
                      {specs.map(({ label, value }) => (
                        <div
                          key={label}
                          className="bg-steel/40 border border-chrome/8 p-3 text-center"
                        >
                          <div
                            className={`font-heading text-base tracking-wider ${
                              color === "plasma" ? "text-plasma" : "text-accent"
                            }`}
                          >
                            {value}
                          </div>
                          <div className="font-mono text-[9px] text-chrome/40 tracking-widest uppercase mt-1">
                            {label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Features */}
                    <ul className="flex flex-col gap-2 mb-8">
                      {features.map((f) => (
                        <li key={f} className="flex items-center gap-3">
                          <Check
                            size={13}
                            className={color === "plasma" ? "text-plasma" : "text-accent"}
                          />
                          <span className="font-body text-chrome-dim text-sm">{f}</span>
                        </li>
                      ))}
                    </ul>

                    <Link href="/contact" className="btn-primary">
                      <span className="flex items-center gap-2">
                        Request Demo <ArrowRight size={13} />
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Separator */}
                {i < robots.length - 1 && (
                  <div className="mt-24 line-accent opacity-30" />
                )}
              </AnimateOnScroll>
            )
          )}
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="py-28 bg-abyss relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <AnimateOnScroll>
            <div className="section-label mb-5">Custom Solutions</div>
            <h2 className="font-display text-[clamp(40px,6vw,80px)] text-white mb-5">
              NEED SOMETHING
              <span className="text-gradient-plasma block">BESPOKE?</span>
            </h2>
            <p className="font-body text-chrome-dim mb-8 text-lg">
              Our engineering team works with partners to develop custom robot configurations. Tell us your operational challenge — we'll engineer the solution.
            </p>
            <Link href="/contact" className="btn-primary">
              <span>Talk to Engineers</span>
            </Link>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
