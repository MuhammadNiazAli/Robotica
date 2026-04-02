# ROBOTICA — Physical Robotics Website

A premium Next.js 14 website for a physical robotics company.  
Built with **Next.js 14 · TypeScript · Tailwind CSS · Framer Motion**

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (custom design system)
- **Animations**: CSS animations + Intersection Observer
- **3D Elements**: Spline Design viewer
- **Icons**: Lucide React
- **Images**: next/image with Unsplash

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — Hero with Spline, capabilities, fleet preview, stats |
| `/about` | Company story, mission, team, milestones timeline |
| `/showcase` | Detailed robot system specifications — ATLAS-7, HELIX-3, SCOUT-X |
| `/technology` | Engineering deep-dive — locomotion, sensory, AI, safety |
| `/services` | Service packages, pricing, industries served |
| `/blog` | Intel blog — articles, case studies, engineering write-ups |
| `/contact` | Contact form, office locations, demo request |

---

## Spline 3D Integration

Spline viewers are placed in key positions:

- **Hero section** (`/`): `https://prod.spline.design/qYulWWH5Tx8G0t5L/scene.splinecode`
- **Showcase page** (`/showcase`): `https://prod.spline.design/hCpwa5QpkXObulPI/scene.splinecode`
- **About page** (`/about`): `https://prod.spline.design/UT749tPuZ-lhDnge/scene.splinecode`

To update Spline URLs, edit the `url` prop in each page file.  
Component: `src/components/ui/SplineViewer.tsx`

---

## Design System

### Colors
- **Void** (`#020408`) — Primary background
- **Accent** (`#00d4ff`) — Primary highlight, interactive elements
- **Plasma** (`#ff6b35`) — Secondary accent, warnings
- **Chrome** (`#c8d8e8`) — Body text

### Fonts
- **Display**: Bebas Neue — large headings
- **Heading**: Orbitron — nav, labels, buttons
- **Body**: DM Sans — paragraphs
- **Mono**: JetBrains Mono — code, tags, metadata

### Key Classes
- `.card-premium` — Standard card component
- `.btn-primary` — Primary CTA button with fill animation
- `.btn-secondary` — Ghost button
- `.section-label` — Small uppercase label
- `.text-gradient-accent` — Cyan gradient text
- `.glow-text-accent` — Text glow effect
- `.grid-bg` — Background grid pattern

---

## Folder Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, metadata, navbar/footer
│   ├── globals.css         # Global styles, design tokens
│   ├── page.tsx            # Homepage
│   ├── about/page.tsx
│   ├── showcase/page.tsx
│   ├── technology/page.tsx
│   ├── services/page.tsx
│   ├── blog/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky nav + mobile drawer
│   │   └── Footer.tsx
│   └── ui/
│       ├── CustomCursor.tsx # Animated cursor (desktop only)
│       ├── SplineViewer.tsx # Spline 3D loader
│       ├── AnimateOnScroll.tsx  # Scroll reveal wrapper
│       └── Counter.tsx     # Animated number counter
├── lib/
│   └── utils.ts
└── types/
    └── spline.d.ts         # Type declarations for spline-viewer
```

---

## Social Media Ready

This site is built for LinkedIn, Facebook, TikTok, and Instagram content:
- Open Graph meta tags configured
- Responsive across all devices (mobile / tablet / desktop)
- Premium visual identity suitable for brand screenshots
- Every page optimized for SEO with human-written content

---

## Performance

- No heavy background 3D animations that block layout
- Spline viewers load only where needed (not on every page)
- Images use Next.js `next/image` with lazy loading
- Custom cursor hidden on mobile to avoid lag
- CSS-only animations where possible
