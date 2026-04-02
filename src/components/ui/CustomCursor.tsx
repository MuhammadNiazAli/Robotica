"use client";

import { useEffect, useRef, useState } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// MAGNETIC FIELD CURSOR  —  Desktop only
//
// Mobile/touch detection strategy (two-layer):
//   1. useState initialises with isDesktop = false (safe for SSR / hydration)
//   2. useEffect checks window.matchMedia("(pointer: fine)") — true only on
//      real pointer devices (mouse/trackpad). Touch screens report "coarse".
//      This is more reliable than user-agent sniffing.
//   3. If not desktop → component returns null, native cursor is untouched.
// ─────────────────────────────────────────────────────────────────────────────

const NUM_PARTICLES = 6;

interface Particle {
  angle: number;
  speed: number;
  radius: number;
  targetRadius: number;
  baseRadius: number;
  size: number;
  opacity: number;
  trailX: number[];
  trailY: number[];
}

function makeParticles(): Particle[] {
  return Array.from({ length: NUM_PARTICLES }, (_, i) => {
    const baseRadius = 22 + i * 7;
    const size = 2.5 - i * 0.2;
    return {
      angle: (i / NUM_PARTICLES) * Math.PI * 2,
      speed: (0.032 + i * 0.008) * (i % 2 === 0 ? 1 : -1),
      radius: baseRadius,
      targetRadius: baseRadius,
      baseRadius,
      size: Math.max(size, 1.2),
      opacity: 1 - i * 0.1,
      trailX: [],
      trailY: [],
    };
  });
}

// ─── Inner component — only mounted when we know it's a desktop ───────────────
function MagneticCursorInner() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coreRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const core   = coreRef.current;
    if (!canvas || !core) return;

    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let mouseX = -200;
    let mouseY = -200;
    let isHover   = false;
    let isDown    = false;
    let isVisible = false;

    const ACCENT = "#00d4ff";
    const PLASMA = "#ff6b35";
    const TRAIL_LEN = 6;

    const particles = makeParticles();

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isVisible = true;
      core.style.left    = `${mouseX}px`;
      core.style.top     = `${mouseY}px`;
      core.style.opacity = "1";
    };

    const onMouseLeave = () => {
      isVisible = false;
      core.style.opacity = "0";
    };

    const onMouseDown = () => { isDown = true;  };
    const onMouseUp   = () => { isDown = false; };

    const onMouseOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      isHover =
        t.tagName === "A"      ||
        t.tagName === "BUTTON" ||
        !!t.closest("a")       ||
        !!t.closest("button")  ||
        getComputedStyle(t).cursor === "pointer";
    };

    document.addEventListener("mousemove",  onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mousedown",  onMouseDown);
    document.addEventListener("mouseup",    onMouseUp);
    document.addEventListener("mouseover",  onMouseOver);

    // Hide the native cursor on desktop only (we added the listener, we remove it)
    document.documentElement.style.cursor = "none";

    let raf: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!isVisible) {
        raf = requestAnimationFrame(draw);
        return;
      }

      const color = isHover ? PLASMA : ACCENT;

      particles.forEach((p, idx) => {
        if (isDown) {
          p.targetRadius = 0;
        } else if (isHover) {
          p.targetRadius = p.baseRadius * 0.45 + idx * 3;
        } else {
          p.targetRadius = p.baseRadius;
        }

        p.radius += (p.targetRadius - p.radius) * 0.14;

        const speedMult = isHover ? 2.2 : (isDown ? 0.3 : 1);
        p.angle += p.speed * speedMult;

        const px = mouseX + Math.cos(p.angle) * p.radius;
        const py = mouseY + Math.sin(p.angle) * p.radius;

        p.trailX.push(px);
        p.trailY.push(py);
        if (p.trailX.length > TRAIL_LEN) { p.trailX.shift(); p.trailY.shift(); }

        // Trail
        for (let t = 1; t < p.trailX.length; t++) {
          const progress = t / p.trailX.length;
          ctx.beginPath();
          ctx.moveTo(p.trailX[t - 1], p.trailY[t - 1]);
          ctx.lineTo(p.trailX[t],     p.trailY[t]);
          ctx.strokeStyle = hexToRgba(color, progress * p.opacity * 0.35);
          ctx.lineWidth   = p.size * progress * 0.9;
          ctx.lineCap     = "round";
          ctx.stroke();
        }

        // Particle glow
        const grd = ctx.createRadialGradient(px, py, 0, px, py, p.size * 2.5);
        grd.addColorStop(0,   hexToRgba(color, p.opacity));
        grd.addColorStop(0.5, hexToRgba(color, p.opacity * 0.5));
        grd.addColorStop(1,   hexToRgba(color, 0));
        ctx.beginPath();
        ctx.arc(px, py, p.size * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // Crisp inner dot
        ctx.beginPath();
        ctx.arc(px, py, p.size * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(color, p.opacity);
        ctx.fill();
      });

      // Magnetic field line
      if (!isDown && particles.length >= 2) {
        const first = particles[0];
        const last  = particles[particles.length - 1];
        const ax = mouseX + Math.cos(first.angle) * first.radius;
        const ay = mouseY + Math.sin(first.angle) * first.radius;
        const bx = mouseX + Math.cos(last.angle)  * last.radius;
        const by = mouseY + Math.sin(last.angle)  * last.radius;

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.quadraticCurveTo(mouseX, mouseY, bx, by);
        ctx.strokeStyle = hexToRgba(color, isHover ? 0.12 : 0.07);
        ctx.lineWidth   = 0.8;
        ctx.setLineDash([3, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Core glow
      const pulseR  = isHover ? 10 : (isDown ? 3 : 6);
      const coreGrd = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, pulseR * 3);
      coreGrd.addColorStop(0, hexToRgba(color, isHover ? 0.25 : 0.15));
      coreGrd.addColorStop(1, hexToRgba(color, 0));
      ctx.beginPath();
      ctx.arc(mouseX, mouseY, pulseR * 3, 0, Math.PI * 2);
      ctx.fillStyle = coreGrd;
      ctx.fill();

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize",      resize);
      document.removeEventListener("mousemove",  onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mousedown",  onMouseDown);
      document.removeEventListener("mouseup",    onMouseUp);
      document.removeEventListener("mouseover",  onMouseOver);
      // Restore native cursor when component unmounts
      document.documentElement.style.cursor = "";
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position:      "fixed",
          inset:         0,
          zIndex:        9999,
          pointerEvents: "none",
        }}
      />
      <div
        ref={coreRef}
        aria-hidden="true"
        style={{
          position:      "fixed",
          zIndex:        10000,
          pointerEvents: "none",
          width:         "5px",
          height:        "5px",
          background:    "var(--accent)",
          transform:     "translate(-50%, -50%)",
          opacity:       0,
          transition:    "background 0.2s, opacity 0.15s",
          boxShadow:     "0 0 8px 2px rgba(0, 212, 255, 0.7)",
          mixBlendMode:  "screen",
        }}
      />
    </>
  );
}

// ─── Public export — guards against mobile/touch before mounting anything ─────
export function CustomCursor() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // "pointer: fine" = mouse/trackpad (desktop)
    // "pointer: coarse" = finger/stylus (mobile/tablet)
    const mq = window.matchMedia("(pointer: fine)");
    setIsDesktop(mq.matches);

    // Also react if user plugs/unplugs a mouse at runtime
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // On mobile → return null, native cursor untouched, no canvas mounted
  if (!isDesktop) return null;

  return <MagneticCursorInner />;
}

// ── Utility ───────────────────────────────────────────────────────────────────
function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
}