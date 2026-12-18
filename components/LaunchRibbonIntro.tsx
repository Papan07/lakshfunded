"use client";

import { useEffect, useState, type CSSProperties } from "react";

const CONFETTI_PIECES = [
  { x: "-125px", y: "-105px", rot: "-45deg", color: "#EA7F36", delay: "1020ms", size: "w-3.5 h-1.5" },
  { x: "130px", y: "-100px", rot: "55deg", color: "#FFB067", delay: "1040ms", size: "w-3.5 h-1.5" },
  { x: "-180px", y: "-40px", rot: "-75deg", color: "#1D1D1B", delay: "1050ms", size: "w-2.5 h-2.5 rounded-full" },
  { x: "180px", y: "-45px", rot: "70deg", color: "#1D1D1B", delay: "1060ms", size: "w-2.5 h-2.5 rounded-full" },
  { x: "-85px", y: "-150px", rot: "-25deg", color: "#CBD5DF", delay: "1030ms", size: "w-3.5 h-2" },
  { x: "88px", y: "-145px", rot: "30deg", color: "#CBD5DF", delay: "1050ms", size: "w-3.5 h-2" },
  { x: "-145px", y: "85px", rot: "40deg", color: "#EA7F36", delay: "1070ms", size: "w-3 h-1.5" },
  { x: "150px", y: "90px", rot: "-40deg", color: "#D4631A", delay: "1080ms", size: "w-3 h-1.5" },
  { x: "-60px", y: "115px", rot: "20deg", color: "#444444", delay: "1060ms", size: "w-2 h-2 rounded-full" },
  { x: "65px", y: "110px", rot: "-25deg", color: "#444444", delay: "1075ms", size: "w-2 h-2 rounded-full" },
  { x: "-205px", y: "30px", rot: "-60deg", color: "#FF9F4D", delay: "1090ms", size: "w-3.5 h-1.5" },
  { x: "205px", y: "25px", rot: "60deg", color: "#FF9F4D", delay: "1090ms", size: "w-3.5 h-1.5" },
];

export function LaunchRibbonIntro() {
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
      className="launch-intro-overlay fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
    >
      {/* Top & bottom cream curtains */}
      <div className="launch-curtain-top pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[#FCF8EE]" />
      <div className="launch-curtain-bottom pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#FCF8EE]" />

      {/* Launch Announcement Above Ribbon (ribbon itself stays clean) */}
      <div className="launch-intro-header pointer-events-none absolute left-1/2 top-1/2 z-20 flex w-[90vw] max-w-[520px] -translate-x-1/2 -translate-y-[165px] flex-col items-center gap-2.5 text-center sm:-translate-y-[195px]">
        <span className="inline-flex items-center rounded-full border border-[#EA7F36]/45 bg-[#FFF5EC] px-4 py-1 font-metropolis text-[11px] font-medium uppercase tracking-[0.18em] text-[#D8661C]">
          Now Launching
        </span>
        <p className="font-display text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#1D1D1B] sm:text-[34px]">
          Welcome to <span className="text-[#EA7F36]">Lakshfunded</span>
        </p>
      </div>

      {/* Single continuous satin ribbon sweeping from left side to right side, then splitting on cut */}
      <div className="launch-ribbon-sweep pointer-events-none absolute inset-x-0 top-1/2 z-10 flex -translate-y-1/2 items-center">
        {/* Left half */}
        <div className="launch-ribbon-left relative h-[42px] w-1/2 sm:h-[54px]">
          <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(180deg,#BF4D0D_0%,#E46C1E_16%,#FFAC63_48%,#F07D2B_68%,#C24E0E_100%)] shadow-[0_14px_26px_rgba(128,52,10,0.26)]">
            <div className="absolute inset-x-0 top-[4px] h-[1px] border-t border-dashed border-white/45" />
            <div className="absolute inset-x-0 bottom-[4px] h-[1px] border-b border-dashed border-white/30" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.24)_55%,transparent_92%)]" />
          </div>
          {/* Flowing S-curl revealed on cut */}
          <svg
            viewBox="0 0 120 90"
            fill="none"
            className="launch-curl-left pointer-events-none absolute -right-[56px] -top-[10px] h-[72px] w-[96px] opacity-0 sm:-right-[72px] sm:-top-[12px] sm:h-[92px] sm:w-[120px]"
          >
            <defs>
              <linearGradient id="satinCurlL" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFAF68" />
                <stop offset="48%" stopColor="#EA7524" />
                <stop offset="100%" stopColor="#B8470A" />
              </linearGradient>
            </defs>
            <path
              d="M 0 12 C 32 10 42 54 74 52 C 94 51 106 32 114 18 L 114 54 C 102 72 84 82 58 78 C 28 73 20 46 0 46 Z"
              fill="url(#satinCurlL)"
            />
            <path
              d="M 2 16 C 30 15 41 58 73 56"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
          </svg>
        </div>

        {/* Right half */}
        <div className="launch-ribbon-right relative h-[42px] w-1/2 sm:h-[54px]">
          <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(180deg,#BF4D0D_0%,#E46C1E_16%,#FFAC63_48%,#F07D2B_68%,#C24E0E_100%)] shadow-[0_14px_26px_rgba(128,52,10,0.26)]">
            <div className="absolute inset-x-0 top-[4px] h-[1px] border-t border-dashed border-white/45" />
            <div className="absolute inset-x-0 bottom-[4px] h-[1px] border-b border-dashed border-white/30" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_8%,rgba(255,255,255,0.24)_45%,transparent_100%)]" />
          </div>
          {/* Flowing S-curl revealed on cut */}
          <svg
            viewBox="0 0 120 90"
            fill="none"
            className="launch-curl-right pointer-events-none absolute -left-[56px] -top-[10px] h-[72px] w-[96px] opacity-0 sm:-left-[72px] sm:-top-[12px] sm:h-[92px] sm:w-[120px]"
          >
            <defs>
              <linearGradient id="satinCurlR" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFAF68" />
                <stop offset="48%" stopColor="#EA7524" />
                <stop offset="100%" stopColor="#B8470A" />
              </linearGradient>
            </defs>
            <path
              d="M 120 12 C 88 10 78 54 46 52 C 26 51 14 32 6 18 L 6 54 C 18 72 36 82 62 78 C 92 73 100 46 120 46 Z"
              fill="url(#satinCurlR)"
            />
            <path
              d="M 118 16 C 90 15 79 58 47 56"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
          </svg>
        </div>
      </div>

      {/* Sculpted 3D Satin Orange Bow centered on the ribbon */}
      <div className="launch-satin-bow pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <svg
          viewBox="0 0 280 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[155px] w-[198px] drop-shadow-[0_14px_24px_rgba(120,46,8,0.28)] sm:h-[195px] sm:w-[250px]"
        >
          <defs>
            <linearGradient id="bowLoopL" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D25A14" />
              <stop offset="35%" stopColor="#FF9E4D" />
              <stop offset="68%" stopColor="#EA7121" />
              <stop offset="100%" stopColor="#9C3806" />
            </linearGradient>
            <linearGradient id="bowLoopR" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D25A14" />
              <stop offset="35%" stopColor="#FF9E4D" />
              <stop offset="68%" stopColor="#EA7121" />
              <stop offset="100%" stopColor="#9C3806" />
            </linearGradient>
            <linearGradient id="bowInnerFold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C2A03" />
              <stop offset="60%" stopColor="#B4460C" />
              <stop offset="100%" stopColor="#DC641B" />
            </linearGradient>
            <linearGradient id="bowTailL" x1="0.8" y1="0" x2="0.1" y2="1">
              <stop offset="0%" stopColor="#A83F08" />
              <stop offset="35%" stopColor="#F5802F" />
              <stop offset="72%" stopColor="#FFA75E" />
              <stop offset="100%" stopColor="#D96119" />
            </linearGradient>
            <linearGradient id="bowTailR" x1="0.2" y1="0" x2="0.9" y2="1">
              <stop offset="0%" stopColor="#A83F08" />
              <stop offset="35%" stopColor="#F5802F" />
              <stop offset="72%" stopColor="#FFA75E" />
              <stop offset="100%" stopColor="#D96119" />
            </linearGradient>
            <radialGradient id="bowKnot" cx="45%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#FFB878" />
              <stop offset="55%" stopColor="#EA7422" />
              <stop offset="100%" stopColor="#A33B07" />
            </radialGradient>
          </defs>

          <path d="M 134 106 L 44 166 L 78 174 L 74 206 L 142 120 Z" fill="url(#bowTailL)" />
          <path d="M 146 106 L 236 166 L 202 174 L 206 206 L 138 120 Z" fill="url(#bowTailR)" />
          <path d="M 134 96 C 102 62 56 32 48 56 C 42 74 58 106 130 108 Z" fill="url(#bowInnerFold)" />
          <path d="M 146 96 C 178 62 224 32 232 56 C 238 74 222 106 150 108 Z" fill="url(#bowInnerFold)" />
          <path d="M 136 96 C 110 42 66 24 54 44 C 44 62 58 112 134 106 Z" fill="url(#bowLoopL)" />
          <path d="M 122 92 C 98 54 70 42 60 54" stroke="rgba(255,255,255,0.4)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 144 96 C 170 42 214 24 226 44 C 236 62 222 112 146 106 Z" fill="url(#bowLoopR)" />
          <path d="M 158 92 C 182 54 210 42 220 54" stroke="rgba(255,255,255,0.4)" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="124" y="84" width="32" height="32" rx="11" fill="url(#bowKnot)" />
          <path d="M 130 90 Q 140 87 150 90" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Snip Flash & Confetti Burst */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2">
        <div className="launch-snip-ring h-24 w-24 rounded-full border-2 border-[#EA7F36]" />
        {CONFETTI_PIECES.map((piece, idx) => (
          <span
            key={idx}
            className={`launch-confetti-piece absolute left-0 top-0 rounded-[2px] ${piece.size}`}
            style={
              {
                backgroundColor: piece.color,
                animationDelay: piece.delay,
                "--cx": piece.x,
                "--cy": piece.y,
                "--crot": piece.rot,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Ceremonial Launch Scissors */}
      <div className="launch-scissors-wrap pointer-events-none absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2">
        <svg
          viewBox="0 0 180 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[110px] w-[140px] drop-shadow-[0_12px_20px_rgba(29,29,27,0.2)] sm:h-[142px] sm:w-[182px]"
        >
          <defs>
            <linearGradient id="steelTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5F8FA" />
              <stop offset="60%" stopColor="#C3CED8" />
              <stop offset="100%" stopColor="#8E9BA8" />
            </linearGradient>
            <linearGradient id="steelBot" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#D6DFE7" />
              <stop offset="100%" stopColor="#99A6B2" />
            </linearGradient>
          </defs>

          <g className="launch-blade-top">
            <path d="M 88 66 L 12 48 C 16 58 32 68 82 72 Z" fill="url(#steelTop)" stroke="#1D1D1B" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M 82 70 L 124 94" stroke="#1D1D1B" strokeWidth="6" strokeLinecap="round" />
            <circle cx="140" cy="103" r="18" fill="#FCF8EE" stroke="#EA7F36" strokeWidth="6" />
            <circle cx="140" cy="103" r="20.5" stroke="#1D1D1B" strokeWidth="2" />
          </g>

          <g className="launch-blade-bottom">
            <path d="M 88 74 L 12 92 C 16 82 32 72 82 68 Z" fill="url(#steelBot)" stroke="#1D1D1B" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M 82 70 L 124 46" stroke="#1D1D1B" strokeWidth="6" strokeLinecap="round" />
            <circle cx="140" cy="37" r="18" fill="#FCF8EE" stroke="#444444" strokeWidth="6" />
            <circle cx="140" cy="37" r="20.5" stroke="#1D1D1B" strokeWidth="2" />
          </g>

          <circle cx="78" cy="70" r="5.5" fill="#EA7F36" stroke="#1D1D1B" strokeWidth="2.4" />
        </svg>
      </div>

      {/* Launch Subtitle Below Ribbon */}
      <div className="launch-intro-tagline pointer-events-none absolute left-1/2 top-1/2 z-20 w-[88vw] max-w-[460px] -translate-x-1/2 translate-y-[108px] text-center sm:translate-y-[128px]">
        <p className="font-sans text-[14px] font-normal tracking-[0.01em] text-[#444444] sm:text-[17px]">
          Exclusive course discounts, now open for learners.
        </p>
      </div>
    </div>
  );
}
