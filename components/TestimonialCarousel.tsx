"use client";

import { useEffect, useState } from "react";

const TESTIMONIALS = [
  {
    quote:
      "Lakshfunded helps us reach motivated students directly—bringing steady enrollments without relying only on influencer campaigns.",
    author: "– Educational Course Partner",
  },
  {
    quote:
      "I unlocked a verified discount on my online course through Lakshfunded's promotional link and checked out straight on the provider's official site.",
    author: "– Student Learner",
  },
  {
    quote:
      "Seeing original prices alongside exclusive discounted offers from multiple course providers in one place makes quality learning truly affordable.",
    author: "– Verified Learner",
  },
];

export function TestimonialCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-w-0 flex-1 overflow-hidden">
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {TESTIMONIALS.map((item) => (
          <div key={item.author} className="w-full shrink-0">
            <blockquote className="font-sans text-[20px] font-light leading-[1.45em] text-[#444444] min-[481px]:text-[22px] min-[801px]:text-[24px] min-[1025px]:text-[28px]">
              {item.quote}
            </blockquote>
            <div className="mt-0 font-sans text-[15px] font-normal leading-[49px] tracking-[0.2px] text-[#444444] min-[481px]:mt-5 min-[801px]:text-[18.5px] min-[1025px]:text-[15px]">
              {item.author}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="mt-2 flex items-center justify-center gap-2 pb-2 pr-[15%] min-[881px]:pr-[10%]">
        {TESTIMONIALS.map((item, idx) => (
          <button
            key={item.author}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Show testimonial ${idx + 1}`}
            className={`h-[6px] w-[6px] cursor-pointer rounded-full transition-colors min-[481px]:h-[8px] min-[481px]:w-[8px] ${
              idx === active
                ? "bg-[#1D1D1B]"
                : "bg-[#1D1D1B]/25 hover:bg-[#1D1D1B]/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
