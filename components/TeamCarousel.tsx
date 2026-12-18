"use client";

import Link from "next/link";
import { useRef } from "react";
import { Reveal } from "./Reveal";

const TEAM_CARDS = [
  {
    name: "Alvaro Alvarez del Rio",
    role: "Co-Founder & Partnerships",
    img: "/assets/2024/12/Alvaro-Alvarez-del-Rio.jpg",
    href: "/people",
  },
  {
    name: "Benjamin Torrero",
    role: "Course Collaborations",
    img: "/assets/2024/12/Benjamin-Torrero.jpg",
    href: "/people",
  },
  {
    name: "Ignacio Monereo",
    role: "Growth & Promotions",
    img: "/assets/2024/12/Ignacio-Monereo.jpg",
    href: "/people",
  },
  {
    name: "Larissa Mansur",
    role: "Head of Platform",
    img: "/assets/2024/12/Larissa-Mansur.jpg",
    href: "/people",
  },
  {
    name: "Pablo Morenes",
    role: "Education Partner",
    img: "/assets/2024/12/Pablo-Morenes.jpg",
    href: "/venturepartners",
  },
  {
    name: "Tomas Braun",
    role: "Education Partner",
    img: "/assets/2024/12/Tomas-Braun.jpg",
    href: "/venturepartners",
  },
];

export function TeamCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 28 : 340;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="w-full pl-[20px] pt-[70px] min-[481px]:pl-[5%] min-[481px]:pt-[9%] min-[1025px]:pl-[6%] min-[1367px]:pl-[7%]">
      <div className="flex items-end justify-between pr-[20px] min-[481px]:pr-[5%] min-[1025px]:pr-[6%] min-[1367px]:pr-[7%]">
        <Reveal variant="anim2">
          <h2 className="gradient-text font-display text-[26px] font-medium tracking-normal min-[481px]:text-[29px] min-[801px]:text-[32px] min-[1025px]:text-[40px]">
            Meet the team
          </h2>
        </Reveal>

        <div className="flex items-center gap-4 min-[481px]:gap-6">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous team member"
            className="cursor-pointer p-1 text-[#2B2926] transition-opacity hover:opacity-60"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 26 20"
              fill="none"
              className="h-auto w-[32px] min-[481px]:w-[39px] min-[801px]:w-[42px]"
            >
              <g transform="matrix(-1 0 0 -1 26 20)">
                <path
                  d="M25.4262 10.5886L26 10L25.4262 9.41147L18.1137 1.91147L17.5398 1.32293L16.3871 2.50001L16.9609 3.08855L22.8871 9.16668H0.8125H0V10.8333H0.8125H22.8871L16.966 16.9115L16.3871 17.5L17.5398 18.6771L18.1137 18.0886L25.4262 10.5886Z"
                  fill="#2B2926"
                />
              </g>
            </svg>
          </button>

          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next team member"
            className="cursor-pointer p-1 text-[#2B2926] transition-opacity hover:opacity-60"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 26 20"
              fill="none"
              className="h-auto w-[32px] min-[481px]:w-[39px] min-[801px]:w-[42px]"
            >
              <path
                d="M25.4262 10.5886L26 10L25.4262 9.41147L18.1137 1.91147L17.5398 1.32293L16.3871 2.50001L16.9609 3.08855L22.8871 9.16668H0.8125H0V10.8333H0.8125H22.8871L16.966 16.9115L16.3871 17.5L17.5398 18.6771L18.1137 18.0886L25.4262 10.5886Z"
                fill="#2B2926"
              />
            </svg>
          </button>
        </div>
      </div>

      <Reveal variant="anim2" delay={120}>
        <div
          ref={trackRef}
          className="mt-[20px] flex snap-x snap-mandatory gap-[24px] overflow-x-auto pb-4 pr-[20px] [scrollbar-width:none] min-[481px]:gap-[28px] min-[481px]:pr-[5%] min-[1367px]:gap-[36px] min-[1367px]:pr-[7%] [&::-webkit-scrollbar]:hidden"
        >
          {TEAM_CARDS.map((member) => (
            <Link
              key={member.name}
              href={member.href}
              className="group w-[84%] shrink-0 snap-start min-[481px]:w-[44%] min-[801px]:w-[calc((100%-56px)/3)] min-[1025px]:w-[calc((100%-84px-80px)/4)] min-[1367px]:w-[calc((100%-108px-80px)/4)]"
            >
              <div className="overflow-hidden rounded-[20px]">
                <div
                  className="h-[420px] w-full rounded-[20px] bg-cover bg-top transition-transform duration-500 group-hover:scale-[1.03] min-[481px]:h-[480px] min-[1025px]:h-[460px] min-[1201px]:h-[475px] min-[1367px]:h-[516px]"
                  style={{ backgroundImage: `url("${member.img}")` }}
                />
              </div>
              <h3 className="mt-[20px] font-sans text-[15px] font-medium leading-[1.3em] text-[#1D1D1B]">
                {member.name}
              </h3>
              <p className="font-sans text-[14px] font-normal leading-[1.4em] text-[#EA7F36]">
                {member.role}
              </p>
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
