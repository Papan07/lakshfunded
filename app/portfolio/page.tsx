import type { Metadata } from "next";
import portfolioData from "@/data/portfolio.json";
import { PortfolioClient } from "@/components/PortfolioClient";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Courses & Partners",
  description:
    "Explore partner platforms and exclusive course discounts brought together under Lakshfunded.",
};

export default function PortfolioPage() {
  return (
    <div className="w-full overflow-x-hidden px-[7%] pt-[6%]">
      <Reveal variant="anim2">
        <h1 className="font-display text-[48px] font-semibold leading-[1.05em] tracking-[-0.02em] text-[#444444] md:text-[76px] xl:text-[92px]">
          Courses &amp; Partners
        </h1>
      </Reveal>

      <PortfolioClient
        hqOptions={portfolioData.hqOptions}
        verticalOptions={portfolioData.verticalOptions}
        companies={portfolioData.companies}
      />
    </div>
  );
}
