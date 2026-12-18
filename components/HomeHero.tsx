"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { HeroDiscountCartoon } from "@/components/HeroDiscountCartoon";

export function HomeHeroSection({
  aboveFoldBottom,
  belowFold,
}: {
  aboveFoldBottom: ReactNode;
  belowFold: ReactNode;
}) {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const animHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bfPlace = () => {
      const host = animHostRef.current;
      const hd = headlineRef.current;
      if (!host || !hd) return;
      const box = host.querySelector<HTMLElement>(".bf-anim");

      if (window.innerWidth <= 1024) {
        host.style.removeProperty("left");
        host.style.removeProperty("right");
        if (box) box.style.removeProperty("width");
        return;
      }

      const range = document.createRange();
      range.selectNodeContents(hd);
      let right = 0;
      const rects = range.getClientRects();
      for (let i = 0; i < rects.length; i++) {
        if (rects[i].width > 2 && rects[i].right > right) {
          right = rects[i].right;
        }
      }
      const parentRect = host.offsetParent
        ? host.offsetParent.getBoundingClientRect()
        : { left: 0 };
      const GAP = 32;
      const avail = window.innerWidth - 20 - (right + GAP);
      const bw = Math.max(
        260,
        Math.min(500, 0.31 * window.innerWidth, avail)
      );
      if (box) box.style.width = `${Math.round(bw)}px`;
      let left = right - parentRect.left + GAP;
      const maxL = window.innerWidth - parentRect.left - bw - 20;
      if (left > maxL) left = maxL;
      host.style.left = `${Math.round(left)}px`;
      host.style.right = "auto";
    };

    bfPlace();
    window.addEventListener("resize", bfPlace);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(bfPlace);
    }
    const t1 = setTimeout(bfPlace, 400);
    const t2 = setTimeout(bfPlace, 1200);
    return () => {
      window.removeEventListener("resize", bfPlace);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <section className="relative flex w-full flex-col px-[20px] min-[481px]:px-[5%] min-[1025px]:px-[6%] min-[1367px]:px-[7%]">
      {/* First Screen (Above the Fold): Headline + Full-body Cartoon + Subheading */}
      <div className="relative mx-auto flex w-full max-w-none flex-col justify-between pb-[24px] pt-[24px] min-[481px]:max-w-[1180px] min-[481px]:pb-[28px] min-[481px]:pt-[44px] min-[1025px]:min-h-[calc(100svh-86px)] min-[1025px]:pt-[13vh] min-[1367px]:max-w-none">
        <div className="relative flex w-full flex-col gap-6 min-[1025px]:block">
          {/* Hero cartoon positioned below headline on mobile/tablet, beside headline on desktop */}
          <div ref={animHostRef} className="bf-host order-2 min-[1025px]:order-none">
            <div className="bf-anim">
              <HeroDiscountCartoon />
            </div>
          </div>

          {/* Hero Headline with staggered line reveal & animated underline */}
          <div className="relative z-10 order-1 min-[1025px]:order-none">
            <h1
              ref={headlineRef}
              className="text-left font-display text-[clamp(30px,8.2vw,40px)] font-semibold leading-[1.08em] tracking-[-0.02em] text-[#444444] min-[481px]:text-[46px] min-[481px]:leading-[1.06em] min-[801px]:text-[56px] min-[1025px]:text-[clamp(56px,5.4vw,84px)] min-[1201px]:text-[clamp(64px,5.6vw,90px)] min-[1367px]:text-[clamp(70px,5.6vw,96px)] min-[1367px]:leading-[1.06em] min-[1900px]:text-[5.3vw] min-[1900px]:leading-[1.04em]"
            >
              <span className="hero-line-mask">
                <span className="hero-line hero-line-1">We partner with</span>
              </span>
              <br />
              <span className="hero-line-mask">
                <span className="hero-line hero-line-2">
                  leading brands and
                </span>
              </span>
              <br />
              <span className="hero-line-mask">
                <span className="hero-line hero-line-3">
                  businesses to bring
                </span>
              </span>
              <br />
              <span className="hero-line-mask">
                <span className="hero-line hero-line-4">
                  <span>you </span>
                  <span className="relative inline-block text-[#ea7f36]">
                    exclusive deals.
                    <svg
                      viewBox="0 0 320 18"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-[0.06em] left-0 h-[0.16em] w-full overflow-visible"
                    >
                      <path
                        d="M3 12.5C82 4.5 210 3.5 317 11"
                        stroke="#EA7F36"
                        strokeWidth="5"
                        strokeLinecap="round"
                        pathLength={1}
                        className="hero-underline-path"
                      />
                    </svg>
                  </span>
                </span>
              </span>
            </h1>
          </div>
        </div>

        <div className="relative z-10">{aboveFoldBottom}</div>
      </div>

      {/* Revealed on Scroll */}
      <div className="mx-auto flex w-full max-w-none flex-col pt-[16px] min-[481px]:max-w-[1180px] min-[1367px]:max-w-none">
        {belowFold}
      </div>
    </section>
  );
}
