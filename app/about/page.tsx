import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Lakshfunded is an exclusive course discounts platform connecting students and learners directly with educational companies and online course providers.",
};

const STATS = [
  {
    value: "Direct",
    icon: "/assets/2025/01/20-years-icon.svg",
    desc: "Collaborations directly with educational companies and online course providers.",
  },
  {
    value: "100% Official",
    icon: "/assets/2025/01/18-companies-icon.svg",
    desc: "Every purchase redirects straight to the provider's official website via exclusive promotional links.",
  },
  {
    value: "1 Platform",
    icon: "/assets/2025/01/750k-icon.svg",
    desc: "Original prices, discounted prices, course details, and offers all under one roof.",
  },
];

const VALUES = [
  { num: "1.", text: "Making quality online education more affordable" },
  { num: "2.", text: "Direct collaboration with educational companies" },
  { num: "3.", text: "Transparent original and discounted course pricing" },
  { num: "4.", text: "Official checkout via exclusive promotional links" },
  { num: "5.", text: "Helping course providers reach motivated learners" },
  { num: "6.", text: "Multiple education partners on one clear platform" },
];

const PLATFORM_STEPS = [
  {
    title: "1. Company Collaboration",
    desc: "We partner directly with educational companies and online course providers instead of relying only on influencers.",
  },
  {
    title: "2. Exclusive Discounts",
    desc: "Partner companies provide us with unique affiliate or promotional links that unlock special discounts on their courses.",
  },
  {
    title: "3. Course Listing",
    desc: "We display each course alongside its original price, discounted price, course details, and available offers.",
  },
  {
    title: "4. Purchase Process",
    desc: "When students select a course and click purchase, they are redirected to the company's official website through our exclusive promotional link.",
  },
  {
    title: "5. Discount Application",
    desc: "The special discounted price is applied when learners complete their purchase through that promotional link.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* Intro & Hero */}
      <section className="relative flex w-full flex-col px-[7%] pt-[6%]">
        <div className="pointer-events-none absolute right-0 top-[-60px] z-0 hidden w-[480px] opacity-25 lg:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/2025/01/Globe-portfolio.svg"
            alt=""
            aria-hidden="true"
            className="w-full"
          />
        </div>

        <Reveal variant="anim2" className="relative z-10">
          <h1 className="font-display text-[48px] font-semibold leading-[1.05em] tracking-[-0.02em] text-[#444444] md:text-[76px] xl:text-[92px]">
            About
          </h1>
        </Reveal>

        <div className="h-[36px] md:h-[50px]" />

        <Reveal variant="anim2" delay={80} className="relative z-10">
          <h2 className="gradient-text max-w-[900px] font-display text-[30px] font-medium leading-[1.2em] md:text-[42px]">
            Making quality online education more affordable.
          </h2>
        </Reveal>

        <Reveal variant="anim2" delay={140} className="relative z-10">
          <p className="mt-[20px] max-w-[903px] font-sans text-[20px] font-light leading-[1.5em] text-[#444444] md:text-[26px]">
            We are building a platform where students and learners can purchase
            online courses at exclusive discounted prices.
          </p>
        </Reveal>

        <Reveal variant="anim2" delay={180} className="relative z-10">
          <p className="mt-[16px] max-w-[756px] font-sans text-[18px] font-light leading-[1.55em] text-[#4F4039] md:text-[22px]">
            Currently, many educational companies promote their courses through
            influencers, affiliates, and social media campaigns. Instead of
            relying only on influencers, Lakshfunded collaborates directly with
            educational companies and course providers to offer special discounts
            to our users.
          </p>
        </Reveal>

        <Reveal variant="anim2" delay={220} className="relative z-10">
          <p className="mt-[16px] max-w-[756px] font-sans text-[18px] font-light leading-[1.55em] text-[#4F4039] md:text-[22px]">
            We act as a bridge between educational companies and students.
            Companies gain additional customers and promotion through our
            website and social media platforms, while students get access to
            courses at lower prices.
          </p>
        </Reveal>

        <Reveal variant="anim2" delay={260} className="relative z-10">
          <p className="mt-[16px] max-w-[756px] font-sans text-[18px] font-medium leading-[1.55em] text-[#1D1D1B] md:text-[22px]">
            One platform. Multiple educational partners. Exclusive student savings.
          </p>
        </Reveal>

        <Reveal variant="fade-in" delay={300} className="relative z-10 mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#E87B35] px-[30px] py-[15px] font-display text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#d96d28]"
          >
            Partner with us
          </Link>
        </Reveal>
      </section>

      {/* Key Metrics */}
      <section className="mt-[80px] w-full px-[7%]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STATS.map((stat, idx) => (
            <Reveal key={stat.value} variant="anim2" delay={idx * 90}>
              <div className="flex h-full flex-col justify-between rounded-[20px] border border-[#CFC8B8] bg-[#CBD5DF]/42 p-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="gradient-text font-display text-[32px] font-medium leading-[1.2]">
                    {stat.value}
                  </h3>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={stat.icon}
                    alt=""
                    aria-hidden="true"
                    className="h-12 w-12 shrink-0 object-contain"
                  />
                </div>
                <p className="mt-6 max-w-[330px] font-sans text-[17px] font-light leading-[1.5] text-[#333333]">
                  {stat.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What we stand for */}
      <section className="mt-[90px] w-full px-[7%]">
        <Reveal variant="anim2">
          <h2 className="gradient-text font-display text-[32px] font-medium leading-[1.2em] md:text-[42px]">
            What we stand for
          </h2>
        </Reveal>

        <div className="mt-[36px] grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((item, idx) => (
            <Reveal key={item.num} variant="anim2" delay={idx * 60}>
              <div className="flex h-full flex-col justify-between rounded-[20px] border border-[#CFC8B8] bg-[#FCF8EE] p-7">
                <span className="font-display text-[22px] font-semibold text-[#E87B35]">
                  {item.num}
                </span>
                <p className="mt-4 font-sans text-[20px] font-light leading-[1.45] text-[#1D1D1B]">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Our Business Model Callout */}
      <section className="mt-[90px] w-full px-[7%]">
        <Reveal variant="line">
          <div className="mb-10 w-full border-t-[1.5px] border-[#444444]" />
        </Reveal>
        <Reveal variant="anim2">
          <h2 className="gradient-text font-display text-[30px] font-medium leading-[1.2em] md:text-[42px]">
            Our Business Model
          </h2>
          <p className="mt-4 max-w-[820px] font-sans text-[20px] font-light leading-[1.5] text-[#444444] md:text-[24px]">
            We bridge educational companies and learners. Partner companies gain
            new customers and promotion across our website and social media
            channels, while students access top courses at lower prices.
          </p>
        </Reveal>
      </section>

      {/* How the Platform Works */}
      <section className="mt-[80px] w-full px-[7%]">
        <Reveal variant="anim2">
          <h2 className="gradient-text font-display text-[30px] font-medium leading-[1.2em] md:text-[42px]">
            How the Platform Works
          </h2>
          <p className="mt-3 max-w-[756px] font-sans text-[18px] font-light leading-[1.55] text-[#4F4039] md:text-[20px]">
            Five straightforward steps from partner collaboration to applying
            your course discount at official checkout.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col">
          {PLATFORM_STEPS.map((step) => (
            <div
              key={step.title}
              className="industry-row flex flex-col justify-between gap-4 px-6 py-8 md:flex-row md:items-center md:px-10"
            >
              <h3 className="industry-heading font-display text-[24px] font-medium text-[#1D1D1B] md:w-[40%] md:text-[30px]">
                {step.title}
              </h3>
              <p className="font-sans text-[17px] font-light leading-[1.5] text-[#444444] md:w-[55%] md:text-[20px]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
