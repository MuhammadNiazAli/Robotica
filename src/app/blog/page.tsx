import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Tag } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export const metadata = {
  title: "Intel — ROBOTICA Robotics Blog",
  description: "Dispatches from the frontier of physical robotics — engineering deep-dives, industry analysis, and news from the ROBOTICA team.",
};

const featured = {
  title: "Why Hydraulic-Electric Hybrid Actuation Is the Future of Humanoid Robots",
  excerpt: "Pure electric actuators can't deliver the torque-to-weight ratio needed for real-world heavy labor. Pure hydraulics lack the fine motor control for precision tasks. We built a hybrid — and here's the engineering behind it.",
  image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&q=80",
  category: "Engineering",
  readTime: "12 min read",
  date: "March 28, 2025",
  slug: "#",
};

const posts = [
  {
    title: "How SCOUT-X Navigates Without GPS: Our SLAM Implementation",
    excerpt: "Running autonomous navigation in GPS-denied environments required us to build our own SLAM stack from the ground up. Here's how it works.",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=700&q=80",
    category: "Technology",
    readTime: "8 min read",
    date: "March 14, 2025",
    slug: "#",
  },
  {
    title: "The Real Cost of Robot Downtime in Automotive Assembly",
    excerpt: "Industry data shows a single robot going offline costs an average of €12,400 per hour. Here's what that means for fleet maintenance strategy.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&q=80",
    category: "Industry",
    readTime: "6 min read",
    date: "February 28, 2025",
    slug: "#",
  },
  {
    title: "Teaching Robots to Handle Fragile Objects: Tactile Sensing Deep Dive",
    excerpt: "A 256-point tactile skin array on a robot manipulator sounds straightforward. The real challenge is interpreting that data fast enough to matter.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&q=80",
    category: "Engineering",
    readTime: "10 min read",
    date: "February 12, 2025",
    slug: "#",
  },
  {
    title: "Field Report: Six Months Deploying ATLAS-7 in Steel Manufacturing",
    excerpt: "Our first long-duration industrial deployment taught us things no lab test could. An honest account of what worked, what failed, and what we changed.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80",
    category: "Case Study",
    readTime: "15 min read",
    date: "January 30, 2025",
    slug: "#",
  },
  {
    title: "ISO 10218-1 Compliance: What It Actually Means for Robot Deployment",
    excerpt: "Safety certification is often treated as a checkbox. In physical robotics, it's the difference between a system that can be deployed and one that sits in a warehouse.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=700&q=80",
    category: "Safety",
    readTime: "7 min read",
    date: "January 15, 2025",
    slug: "#",
  },
  {
    title: "Why We Chose ROS 2 Over a Custom RTOS for Our Main Control Loop",
    excerpt: "The debate between ROS 2 and custom real-time OS for robot control is real. We tried both. Here's an honest comparison of what we learned.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700&q=80",
    category: "Engineering",
    readTime: "9 min read",
    date: "January 2, 2025",
    slug: "#",
  },
];

const categories = ["All", "Engineering", "Industry", "Case Study", "Safety", "Technology"];

const categoryColor: Record<string, string> = {
  Engineering: "text-accent border-accent/20 bg-accent/8",
  Industry: "text-plasma border-plasma/20 bg-plasma/8",
  "Case Study": "text-neon-amber border-neon-amber/20 bg-neon-amber/8",
  Safety: "text-neon-green border-neon-green/20 bg-neon-green/8",
  Technology: "text-accent border-accent/20 bg-accent/8",
};

export default function Blog() {
  return (
    <div className="bg-void pt-20">
      {/* ═══ HERO ═══ */}
      <section className="py-20 relative overflow-hidden border-b border-accent/10">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll className="max-w-2xl">
            <div className="section-label mb-5">Intelligence Briefing</div>
            <h1 className="font-display text-[clamp(56px,9vw,110px)] text-white leading-tight mb-6">
              INTEL
            </h1>
            <p className="font-body text-chrome-dim text-lg leading-relaxed">
              Engineering deep-dives, industry analysis, field reports, and dispatches from the frontier of physical robotics. Written by the engineers building these systems.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ═══ CATEGORY FILTER ═══ */}
      <div className="border-b border-accent/10 bg-abyss/60 sticky top-16 lg:top-20 z-30 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex gap-1 overflow-x-auto py-4 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`font-mono text-[11px] tracking-widest uppercase px-4 py-2 border whitespace-nowrap transition-all duration-200 ${
                  cat === "All"
                    ? "bg-accent/15 border-accent/30 text-accent"
                    : "border-chrome/10 text-chrome/40 hover:border-chrome/20 hover:text-chrome-dim"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ FEATURED ═══ */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll>
            <Link
              href={featured.slug}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-0 border border-chrome/10 hover:border-accent/25 transition-all duration-500 overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-64 lg:h-auto overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-void/60 lg:bg-gradient-to-r lg:from-transparent lg:to-abyss/90" />
                <div className="absolute top-4 left-4">
                  <span className="font-mono text-[10px] tracking-widest px-3 py-1 uppercase border text-accent border-accent/20 bg-void/80">
                    Featured
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="bg-abyss/80 p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className={`font-mono text-[10px] tracking-widest px-2 py-1 uppercase border ${categoryColor[featured.category]}`}
                  >
                    {featured.category}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[11px] text-chrome/40">
                    <Clock size={11} /> {featured.readTime}
                  </span>
                </div>
                <h2 className="font-heading text-lg lg:text-xl tracking-wide text-white mb-4 leading-snug group-hover:text-accent transition-colors duration-300">
                  {featured.title}
                </h2>
                <p className="font-body text-chrome-dim text-sm leading-relaxed mb-6">
                  {featured.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-chrome/40">
                    {featured.date}
                  </span>
                  <span className="flex items-center gap-2 font-heading text-[11px] text-accent tracking-widest uppercase group-hover:gap-4 transition-all">
                    Read Article <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ═══ POST GRID ═══ */}
      <section className="pb-28 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map(({ title, excerpt, image, category, readTime, date, slug }, i) => (
              <AnimateOnScroll key={title} delay={i * 80}>
                <Link
                  href={slug}
                  className="group block card-premium overflow-hidden h-full"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={image}
                      alt={title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-void/70 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span
                        className={`font-mono text-[10px] tracking-widest px-2 py-1 uppercase border ${categoryColor[category] ?? "text-accent border-accent/20 bg-accent/8"}`}
                      >
                        {category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col h-[calc(100%-12rem)]">
                    <h3 className="font-heading text-sm tracking-wide text-white mb-3 leading-snug group-hover:text-accent transition-colors flex-1">
                      {title}
                    </h3>
                    <p className="font-body text-chrome-dim text-xs leading-relaxed mb-4 line-clamp-3">
                      {excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-chrome/8">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 font-mono text-[10px] text-chrome/40">
                          <Clock size={10} /> {readTime}
                        </span>
                        <span className="font-mono text-[10px] text-chrome/30">
                          {date}
                        </span>
                      </div>
                      <ArrowRight
                        size={12}
                        className="text-accent opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>

          {/* Load more */}
          <AnimateOnScroll className="text-center mt-12">
            <button className="btn-secondary">Load More Articles</button>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
