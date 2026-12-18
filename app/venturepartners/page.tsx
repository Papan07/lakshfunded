import type { Metadata } from "next";
import venturePartners from "@/data/venture-partners.json";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Course Partners",
  description:
    "Our partner collaborators work with educational companies to secure exclusive course discounts and promotional links for learners.",
};

export default function VenturePartnersPage() {
  return (
    <div className="w-full overflow-x-hidden px-[7%] pt-[6%]">
      <Reveal variant="anim2">
        <h1 className="font-display text-[48px] font-semibold leading-[1.05em] tracking-[-0.02em] text-[#444444] md:text-[76px] xl:text-[92px]">
          Course Partners
        </h1>
      </Reveal>

      <Reveal variant="anim2" delay={100}>
        <p className="mt-6 max-w-[820px] font-sans text-[20px] font-light leading-[1.5em] text-[#444444] md:text-[26px]">
          Our partnership specialists collaborate directly with online course
          providers to negotiate exclusive discounts and verified promotional
          links for students.
        </p>
      </Reveal>

      <div className="bfa mt-[48px]">
        <div className="bfa-grid">
          {venturePartners.map((vp) => (
            <article key={vp.name} className="bfa-card">
              <a href={vp.linkedin} target="_blank" rel="noopener noreferrer">
                <div className="bfa-ph">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={vp.img} alt={vp.name} loading="lazy" />
                </div>
              </a>
              <div className="bfa-n">
                <a href={vp.linkedin} target="_blank" rel="noopener noreferrer">
                  {vp.name}
                </a>
              </div>
              <div className="bfa-r">{vp.role}</div>
              <p className="bfa-b">{vp.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
