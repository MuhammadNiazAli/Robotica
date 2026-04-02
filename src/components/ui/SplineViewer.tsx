"use client";

import { useEffect, useRef } from "react";

interface SplineViewerProps {
  url: string;
  className?: string;
}

export function SplineViewer({ url, className = "" }: SplineViewerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current || !ref.current) return;
    loaded.current = true;

    // Load spline script once
    if (!document.querySelector('script[data-spline]')) {
      const script = document.createElement("script");
      script.type = "module";
      script.src = "https://unpkg.com/@splinetool/viewer@1.12.73/build/spline-viewer.js";
      script.setAttribute("data-spline", "true");
      document.head.appendChild(script);
    }

    const viewer = document.createElement("spline-viewer");
    viewer.setAttribute("url", url);
    viewer.setAttribute("loading-anim-type", "none");
    viewer.style.width = "100%";
    viewer.style.height = "100%";
    viewer.style.display = "block";
    ref.current.appendChild(viewer);
  }, [url]);

  return <div ref={ref} className={`w-full h-full ${className}`} />;
}
