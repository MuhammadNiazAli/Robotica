import Image from "next/image";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Cpu, Eye, Radio, Zap, Settings, Shield, GitBranch, Layers } from "lucide-react";

export const metadata = {
  title: "Technology — ROBOTICA",
  description: "Explore the cutting-edge technology stack powering ROBOTICA's physical robot systems — from locomotion and sensory systems to onboard intelligence.",
};

const pillars = [
  {
    icon: Settings,
    title: "Locomotion Architecture",
    subtitle: "Moving Through Reality",
    id: "locomotion",
    desc: "Physical robots live and die by their ability to move. ROBOTICA's locomotion systems use hydraulic-electric hybrid actuation — delivering the raw power of hydraulics with the fine control precision of electric servo drives. Each joint integrates a custom-developed torque sensor that feeds real-time force data back to the central controller at 2kHz, enabling terrain-adaptive gait adjustment within 8 milliseconds.",
    details: [
      "28-DOF full-body kinematic model updated at 1kHz",
      "Proprioceptive + exteroceptive sensor fusion",
      "Dynamic stability control under 25kg unpredictable loads",
      "Passive compliant joints for safe human interaction",
    ],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    color: "accent",
  },
  {
    icon: Eye,
    title: "Sensory Array Systems",
    subtitle: "Perceiving the Physical World",
    id: "sensory",
    desc: "ROBOTICA robots carry a sensor stack that rivals purpose-built autonomous vehicles — but integrated into a mobile, task-capable form factor. Multi-plane LiDAR provides real-time 3D mapping of the operating environment while redundant stereo vision cameras handle object recognition, depth estimation, and surface analysis at 60fps.",
    details: [
      "360° LiDAR at 100m range, 0.1° angular resolution",
      "Dual stereo cameras with active structured-light fill",
      "Thermal imaging for night and low-visibility ops",
      "Tactile skin on manipulator surfaces — 256 pressure points",
    ],
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
    color: "plasma",
  },
  {
    icon: Cpu,
    title: "Onboard Intelligence",
    subtitle: "Real-Time Autonomous Decision Making",
    id: "ai",
    desc: "Our robot systems do not rely on cloud connectivity. All perception, planning, and control runs on-device — a custom ARM-cluster compute module paired with dedicated neural processing hardware. This enables full autonomous operation in environments without communication infrastructure, with sub-10ms end-to-end latency from sensor input to motor output.",
    details: [
      "72 TOPS onboard neural processing — zero cloud dependency",
      "Behavior tree task planner with runtime replanning",
      "SLAM-based mapping with cross-session map persistence",
      "Reinforcement-learned manipulation policies",
    ],
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&q=80",
    color: "accent",
  },
  {
    icon: Shield,
    title: "Safety Protocol Stack",
    subtitle: "Safety as Architecture, Not Feature",
    id: "safety",
    desc: "Every ROBOTICA system has safety designed in at the hardware level — not added as a software afterthought. Triple-redundant emergency stop circuits, physically decoupled from software. Force-limiting joints that go passive within 10ms when contact force exceeds programmed thresholds. All safety certifications maintained for ISO 10218-1 and ISO/TS 15066.",
    details: [
      "Hardware-level emergency stop — independent of software",
      "Force-limiting at joint level: <50N threshold configurable",
      "Encrypted command authentication — no spoofing attacks",
      "Black-box logging of all decisions for post-incident review",
    ],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    color: "plasma",
  },
];

const techStack = [
  { icon: Layers, label: "Materials", items: ["7075 Aerospace Aluminum", "Carbon Fiber Composite", "Titanium Alloy Joints", "Self-healing Elastomers"] },
  { icon: Cpu, label: "Compute", items: ["ARM Cortex-A78 Cluster", "Custom NPU 72 TOPS", "Dual CAN-FD buses", "EtherCAT motion control"] },
  { icon: GitBranch, label: "Software", items: ["ROS 2 Realtime Layer", "Custom RTOS Controller", "PyTorch 2.x Inference", "OTA Update Architecture"] },
  { icon: Radio, label: "Comms", items: ["5G / LTE / WiFi 6E", "Encrypted Mesh Radio", "Satellite fallback", "Edge-to-cloud telemetry"] },
  { icon: Zap, label: "Power", items: ["LiFePO4 72V Battery", "Kinetic energy recovery", "Hot-swap modules", "Solar integration ready"] },
  { icon: Eye, label: "Sensing", items: ["Solid-state LiDAR", "Stereo RGB + IR", "IMU 6-axis 1kHz", "Tactile skin array"] },
];

export default function Technology() {
  return (
    <div className="bg-void pt-20">
      {/* ═══ HERO ═══ */}
      <section className="relative py-24 overflow-hidden border-b border-accent/10">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-0 bg-radial-glow" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <AnimateOnScroll>
            <div className="section-label mb-5">Engineering Deep-Dive</div>
            <h1 className="font-display text-[clamp(56px,10vw,120px)] text-white leading-tight mb-6">
              THE
              <span className="text-gradient-accent block">TECHNOLOGY</span>
            </h1>
            <p className="font-body text-chrome-dim text-lg max-w-2xl mx-auto leading-relaxed">
              Physical robots require engineering across mechanical, electrical, and software domains simultaneously — with zero tolerance for failure. Here's how we do it.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ═══ PILLARS ═══ */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-24">
          {pillars.map(({ icon: Icon, title, subtitle, id, desc, details, image, color }, i) => (
            <AnimateOnScroll key={id}>
              <div
                id={id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  i % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Image side */}
                <div className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="relative border border-chrome/10 overflow-hidden group">
                    <Image
                      src={image}
                      alt={title}
                      width={800}
                      height={520}
                      className="w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 aspect-[3/2]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-void/50 to-transparent" />
                    {/* Icon badge */}
                    <div className="absolute top-4 left-4 w-10 h-10 bg-void/90 border border-accent/20 flex items-center justify-center">
                      <Icon size={18} className="text-accent" />
                    </div>
                  </div>
                </div>

                {/* Text side */}
                <div className={i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <div className={`section-label mb-2 ${color === "plasma" ? "text-plasma" : "text-accent"}`}>
                    {subtitle}
                  </div>
                  <h2 className="font-display text-[clamp(36px,5vw,64px)] text-white leading-tight mb-5">
                    {title}
                  </h2>
                  <p className="font-body text-chrome-dim text-sm leading-relaxed mb-7">
                    {desc}
                  </p>
                  <ul className="flex flex-col gap-3">
                    {details.map((d) => (
                      <li key={d} className="flex items-start gap-3">
                        <div
                          className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${
                            color === "plasma" ? "bg-plasma" : "bg-accent"
                          }`}
                        />
                        <span className="font-mono text-xs text-chrome-dim leading-relaxed">
                          {d}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {i < pillars.length - 1 && (
                <div className="mt-24 line-accent opacity-20" />
              )}
            </AnimateOnScroll>
          ))}
        </div>
      </section>

      {/* ═══ TECH STACK GRID ═══ */}
      <section className="py-28 bg-abyss relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll className="text-center mb-14">
            <div className="section-label mb-4">Full Stack</div>
            <h2 className="font-display text-[clamp(40px,6vw,80px)] text-white">
              WHAT POWERS THEM
            </h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {techStack.map(({ icon: Icon, label, items }, i) => (
              <AnimateOnScroll key={label} delay={i * 80}>
                <div className="card-premium p-6 h-full group">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-8 h-8 bg-accent/8 border border-accent/15 flex items-center justify-center">
                      <Icon size={15} className="text-accent" />
                    </div>
                    <span className="font-heading text-xs tracking-widest text-white uppercase">
                      {label}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-2.5">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="font-mono text-xs text-chrome-dim flex items-center gap-2.5"
                      >
                        <span className="w-1 h-1 bg-accent/40 rounded-full flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
