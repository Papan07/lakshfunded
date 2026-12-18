import type { Metadata } from "next";
import Link from "next/link";
import { HomeHeroSection } from "@/components/HomeHero";
import { Reveal } from "@/components/Reveal";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { TeamCarousel } from "@/components/TeamCarousel";
import { TypewriterStatements } from "@/components/TypewriterStatements";

export const metadata: Metadata = {
  title: {
    absolute: "Lakshfunded | Exclusive Course Discounts Platform",
  },
  description:
    "Lakshfunded partners directly with educational companies and online course providers to bring students exclusive course discounts and official promo offers.",
  alternates: {
    canonical: "https://www.lakshfunded.com",
  },
};

export default function HomePage() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* Section 1: Hero & Thesis */}
      <HomeHeroSection
        aboveFoldBottom={
          <div className="mt-[28px] min-[481px]:mt-[36px] min-[1025px]:mt-[clamp(32px,4.5vh,56px)]">
            <Reveal variant="anim2">
              <h2 className="gradient-text max-w-[1000px] font-display text-[26px] font-medium leading-[1.15em] tracking-[-0.01em] min-[481px]:text-[32px] min-[801px]:text-[38px] min-[1025px]:text-[clamp(34px,3.1vw,46px)] min-[1900px]:max-w-[61%] min-[1900px]:text-[2.7vw] min-[1900px]:leading-[1.25em]">
                Great deals shouldn&apos;t be{" "}
                <strong className="font-bold">hard to find.</strong>
              </h2>
            </Reveal>

            <Reveal variant="anim2" delay={80}>
              <p className="mt-[14px] max-w-[752px] font-sans text-[18px] font-light leading-[1.5em] text-[#444444] min-[481px]:text-[20px] min-[801px]:text-[22px] min-[1025px]:mt-[16px] min-[1025px]:max-w-[812px] min-[1025px]:text-[clamp(20px,1.75vw,26px)] min-[1201px]:max-w-[854px] min-[1367px]:max-w-[903px] min-[1900px]:max-w-[59%] min-[1900px]:text-[1.7vw] min-[1900px]:leading-[1.3em]">
                At Lakshfunded, instead of relying only on influencers, we
                collaborate directly with educational companies and course
                providers so students and learners can purchase online courses
                at exclusive discounted prices.
              </p>
            </Reveal>
          </div>
        }
        belowFold={
          <>
            <Reveal variant="anim2" delay={80}>
              <p className="mt-[8px] max-w-[672px] font-sans text-[19px] font-light leading-[1.5em] text-[#4F4039] min-[481px]:text-[21px] min-[801px]:text-[22px] min-[1025px]:max-w-[682px] min-[1025px]:text-[26px] min-[1201px]:max-w-[718px] min-[1367px]:max-w-[756px] min-[1900px]:max-w-[51%] min-[1900px]:text-[1.7vw] min-[1900px]:leading-[1.3em]">
                We act as a bridge between educational companies and students—listing
                original prices, discounted prices, and official promotional links
                to make quality online education more affordable.
              </p>
            </Reveal>

            <div className="h-[24px] min-[481px]:h-[45px] min-[1025px]:h-[47px] min-[1201px]:h-[51px] min-[1367px]:h-[40px]" />

            <div className="w-full">
              <div className="my-[6px] h-[1.5px] w-full bg-[#1D1D1B]" />
            </div>

            <div className="mt-[20px] flex flex-col gap-[16px]">
              <TypewriterStatements />

              <Reveal
                variant="fade-in"
                delay={300}
                className="self-end"
              >
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center rounded-full bg-[#444444] px-[20px] pb-[18px] pt-[20px] font-display text-[13px] font-medium uppercase tracking-[0.05em] text-white transition-colors duration-200 hover:bg-[#2b2b2b] min-[481px]:px-[34px] min-[481px]:py-[16px]"
                >
                  Get to know us
                </Link>
              </Reveal>
            </div>
          </>
        }
      />

      {/* Section 2: Testimonials Card */}
      <section className="mt-[70px] w-full px-[20px] min-[481px]:mt-[100px] min-[481px]:px-[4%] min-[1025px]:px-[5%] min-[1367px]:mt-[110px] min-[1367px]:px-[6%] min-[1900px]:mt-[6%]">
        <Reveal
          variant="anim3"
          className="mx-auto w-full min-[481px]:max-w-[1210px] min-[1367px]:max-w-none"
        >
          <div className="w-full rounded-[15px] bg-[#CBD5DF] px-[25px] pb-[2px] pt-[28px] min-[481px]:rounded-[30px] min-[481px]:px-[30px] min-[481px]:pb-[30px] min-[481px]:pt-[40px] min-[801px]:px-[50px] min-[801px]:pb-[32px] min-[801px]:pt-[58px] min-[1025px]:px-[60px] min-[1201px]:px-[70px] min-[1201px]:pb-[27px] min-[1201px]:pt-[52px] min-[1367px]:px-[80px] min-[1367px]:pb-[29px] min-[1367px]:pt-[54px]">
            <Reveal variant="fade-in">
              <div className="flex flex-row flex-nowrap items-start gap-[18px] min-[481px]:gap-[21px] min-[801px]:gap-[40px] min-[1025px]:gap-[53px] min-[1201px]:gap-[60px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/2025/01/quote-grey.svg"
                  alt=""
                  aria-hidden="true"
                  className="mt-[6px] w-[34px] shrink-0 min-[481px]:mt-[12px] min-[481px]:w-[80px] min-[801px]:w-[103px] min-[1367px]:mt-[13px] min-[1367px]:w-[111px] min-[1900px]:w-[11vw]"
                />
                <TestimonialCarousel />
              </div>
            </Reveal>
          </div>
        </Reveal>
      </section>

      {/* Section 3: Meet the Team Carousel */}
      <TeamCarousel />

      {/* Section 4: Bottom CTA Card */}
      <section className="mt-[50px] w-full px-[4%] min-[801px]:mt-[70px] min-[1201px]:mt-[80px] min-[1201px]:px-[5%] min-[1367px]:mt-[100px] min-[1367px]:px-[6%]">
        <Reveal
          variant="anim3"
          className="mx-auto w-full min-[481px]:max-w-[1210px] min-[1367px]:max-w-none"
        >
          <div className="flex w-full flex-col justify-center rounded-[20px] bg-[#444444] px-[20px] py-[35px] min-[481px]:px-[30px] min-[481px]:pb-[80px] min-[481px]:pt-[75px] min-[801px]:px-[50px] min-[801px]:pb-[78px] min-[801px]:pt-[74px] min-[1025px]:px-[60px] min-[1201px]:px-[70px] min-[1201px]:pb-[83px] min-[1201px]:pt-[70px] min-[1367px]:px-[80px] min-[1367px]:pb-[87px] min-[1367px]:pt-[70px]">
            <Reveal variant="fade-in">
              <h2 className="gradient-text-white font-display text-[26px] font-medium leading-[34px] tracking-normal min-[481px]:text-[29px] min-[481px]:leading-[50px] min-[801px]:text-[32px] min-[1025px]:text-[40px] min-[1025px]:leading-[56px] min-[1201px]:leading-[58px] min-[1367px]:leading-[1.25em] min-[1900px]:text-[2.7vw] min-[1900px]:leading-[1.25em]">
                Partner with us to bring exclusive course discounts to students
                and learners everywhere
              </h2>
            </Reveal>

            <Reveal variant="fade-in" delay={120}>
              <Link
                href="/contact"
                className="mt-[28px] inline-flex items-center justify-center rounded-full bg-[#E87B35] px-[15px] pb-[10px] pt-[19px] font-display text-[12px] font-medium uppercase leading-none tracking-[0.06em] text-white transition-colors duration-200 hover:bg-[#d96d28] min-[481px]:mt-[40px] min-[481px]:px-[26px] min-[481px]:py-[13px] min-[1900px]:text-[0.92vw]"
              >
                Partner with us
              </Link>
            </Reveal>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
