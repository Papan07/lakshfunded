import type { Metadata } from "next";
import advisors from "@/data/advisors.json";
import { AdvisorsClient } from "@/components/AdvisorsClient";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Educators",
  description:
    "Our network of educators, subject experts, and course mentors helping bring quality online learning at discounted prices.",
};

export default function AdvisorsPage() {
  return (
    <div className="w-full overflow-x-hidden px-[7%] pt-[6%]">
      <Reveal variant="anim2">
        <h1 className="font-display text-[48px] font-semibold leading-[1.05em] tracking-[-0.02em] text-[#444444] md:text-[76px] xl:text-[92px]">
          Educators
        </h1>
      </Reveal>

      <Reveal variant="anim2" delay={100}>
        <p className="mt-6 max-w-[820px] font-sans text-[20px] font-light leading-[1.5em] text-[#444444] md:text-[26px]">
          Our community of educators and industry practitioners helps curate
          trusted courses across technology, design, finance, growth, and
          career skills.
        </p>
      </Reveal>

      <AdvisorsClient advisors={advisors} />
    </div>
  );
}
