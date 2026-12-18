"use client";

import { useEffect, useState } from "react";

export function KineticGridIntro() {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const timer = window.setTimeout(
      () => setDismissed(true),
      prefersReduced ? 0 : 2850
    );

    return () => window.clearTimeout(timer);
  }, []);

  if (dismissed) return null;

  return (
    <div
      role="presentation"
      aria-hidden="true"
      className="kinetic-intro-overlay fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-6 bg-[#FCF8EE] px-6"
    >
      {/* Modular 10-piece Capsule & Circle Kinetic Grid (matching reference geometry in website colors) */}
      <div className="kinetic-grid-stage w-[230px] sm:w-[270px]">
        <svg
          viewBox="0 0 260 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full overflow-visible"
        >
          {/* 1. Top-Left wide pill — Primary Orange */}
          <rect
            x="18"
            y="14"
            width="80"
            height="30"
            rx="15"
            fill="#EA7F36"
            className="k-part k-part-1"
          />

          {/* 2. Top-Center-Right pill — Deep Ink */}
          <rect
            x="114"
            y="14"
            width="76"
            height="30"
            rx="15"
            fill="#1D1D1B"
            className="k-part k-part-2"
          />

          {/* 3. Right tall vertical pill — Charcoal */}
          <rect
            x="206"
            y="26"
            width="28"
            height="114"
            rx="14"
            fill="#444444"
            className="k-part k-part-3"
          />

          {/* 4. Left vertical pill — Slate Blue-Grey */}
          <rect
            x="18"
            y="64"
            width="24"
            height="84"
            rx="12"
            fill="#9FB1C4"
            className="k-part k-part-4"
          />

          {/* 5. Middle Row-2 pill — Warm Apricot */}
          <rect
            x="58"
            y="66"
            width="86"
            height="24"
            rx="12"
            fill="#F2A15D"
            className="k-part k-part-5"
          />

          {/* 6. Middle Row-3 circle — Primary Orange */}
          <circle
            cx="72"
            cy="116"
            r="14"
            fill="#EA7F36"
            className="k-part k-part-6"
          />

          {/* 7. Middle Row-3 pill — Warm Taupe */}
          <rect
            x="100"
            y="104"
            width="86"
            height="24"
            rx="12"
            fill="#4F4039"
            className="k-part k-part-7"
          />

          {/* 8. Bottom-Left circle 1 — Charcoal */}
          <circle
            cx="31"
            cy="174"
            r="14"
            fill="#444444"
            className="k-part k-part-8"
          />

          {/* 9. Bottom-Left circle 2 — Soft Slate */}
          <circle
            cx="72"
            cy="174"
            r="14"
            fill="#CBD5DF"
            className="k-part k-part-9"
          />

          {/* 10. Bottom-Right wide pill — Vibrant Orange */}
          <rect
            x="104"
            y="158"
            width="108"
            height="32"
            rx="16"
            fill="#E87B35"
            className="k-part k-part-10"
          />
        </svg>
      </div>

      {/* Subtle Brand Wordmark */}
      <p className="kinetic-brand-label font-metropolis text-[12px] font-medium uppercase tracking-[0.28em] text-[#444444] sm:text-[13px]">
        Laksh<span className="text-[#EA7F36]">Funded</span>
      </p>
    </div>
  );
}
