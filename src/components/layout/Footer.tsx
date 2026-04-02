import Link from "next/link";
import { Zap, Twitter, Linkedin, Youtube, Instagram, ArrowUpRight } from "lucide-react";

const footerLinks = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Our Mission", href: "/about#mission" },
    { label: "Team", href: "/about#team" },
    { label: "Careers", href: "/contact" },
  ],
  Technology: [
    { label: "Locomotion Systems", href: "/technology" },
    { label: "Sensory Array", href: "/technology#sensory" },
    { label: "AI Integration", href: "/technology#ai" },
    { label: "Safety Protocols", href: "/technology#safety" },
  ],
  Products: [
    { label: "Showcase", href: "/showcase" },
    { label: "Services", href: "/services" },
    { label: "Intel Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
};

const socials = [
  { icon: Twitter, href: "#", label: "Twitter / X" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-abyss border-t border-accent/10 overflow-hidden">
      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg opacity-50" />

      {/* Glow orb */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 rounded-full bg-accent/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Top section */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 group w-fit mb-6">
              <div className="relative w-9 h-9">
                <div className="absolute inset-0 bg-accent/20 rounded-sm rotate-45" />
                <Zap size={16} className="absolute inset-0 m-auto text-accent" />
              </div>
              <span className="font-heading text-lg tracking-[0.2em] text-white">
                ROBOTICA
              </span>
            </Link>
            <p className="font-body text-chrome-dim text-sm leading-relaxed mb-6 max-w-xs">
              Engineering the physical robots that will define the next era of human civilization. Precision, intelligence, and relentless innovation.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 border border-chrome/10 flex items-center justify-center text-chrome-dim hover:text-accent hover:border-accent/30 transition-all duration-300 hover:shadow-accent-sm"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="section-label mb-5">{category}</h4>
              <ul className="flex flex-col gap-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="font-body text-sm text-chrome-dim hover:text-accent transition-colors flex items-center gap-1 group"
                    >
                      <span className="w-0 h-px bg-accent transition-all duration-300 group-hover:w-3" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter bar */}
        <div className="py-8 border-t border-accent/10 border-b border-accent/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-sm tracking-widest text-white mb-1">
                INTELLIGENCE BRIEFING
              </h3>
              <p className="text-chrome-dim text-sm">
                Weekly dispatches from the frontier of physical robotics.
              </p>
            </div>
            <div className="flex gap-0 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="bg-steel/60 border border-accent/15 px-4 py-3 text-sm font-mono text-chrome placeholder:text-chrome/30 focus:outline-none focus:border-accent/40 flex-1 md:w-64 transition-colors"
              />
              <button className="bg-accent/10 border border-accent/20 border-l-0 px-5 py-3 text-accent hover:bg-accent hover:text-void transition-all duration-300 flex items-center gap-2 font-heading text-xs tracking-widest">
                JOIN <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-chrome/30 tracking-widest">
            © {year} ROBOTICA INC. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <Link
                key={item}
                href="#"
                className="font-mono text-[11px] text-chrome/30 hover:text-accent/60 transition-colors tracking-wider"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
