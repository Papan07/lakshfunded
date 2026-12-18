import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "People",
  description:
    "Meet the team behind Lakshfunded connecting educational companies and students with exclusive course discounts.",
};

const TEAM = [
  {
    name: "Alvaro Alvarez del Rio",
    role: "Co-Founder & Partnerships",
    img: "/assets/2024/12/Alvaro-Alvarez-del-Rio.jpg",
    linkedin: "https://www.linkedin.com/in/alvaroalvarezdelrio",
    lead: "I believe quality education should be accessible to everyone.",
    paragraphs: [
      "Building direct relationships with educational companies and online course providers is the core of our work. Instead of relying solely on influencer campaigns, we collaborate directly with educators so students get genuine savings.",
      "Our focus is creating win-win partnerships where course providers reach motivated learners and students unlock exclusive discounted pricing.",
    ],
  },
  {
    name: "Benjamin Torrero",
    role: "Course Collaborations",
    img: "/assets/2024/12/Benjamin-Torrero.jpg",
    linkedin: "https://www.linkedin.com/in/benjamin-torrero/",
    lead: "I focus on onboarding trusted educational partners.",
    paragraphs: [
      "From coding and finance to career certifications, I work with course creators and edtech teams to structure unique promotional links and transparent student discounts.",
      "Every listing is verified so learners see clear original prices alongside exclusive discounted offers.",
    ],
  },
  {
    name: "Ignacio Monereo",
    role: "Growth & Promotions",
    img: "/assets/2024/12/Ignacio-Monereo.jpg",
    linkedin: "https://www.linkedin.com/in/ignacio-monereo/",
    lead: "I help partner courses reach learners across web and social channels.",
    paragraphs: [
      "With years of experience in digital distribution and creator ecosystems, I help educational partners promote their discounted courses effectively to students worldwide.",
      "When learners click a course on Lakshfunded, they go straight to the official provider site with their exclusive discount applied.",
    ],
  },
  {
    name: "Larissa Mansur",
    role: "Head of Platform",
    img: "/assets/2024/12/Larissa-Mansur.jpg",
    linkedin: "https://www.linkedin.com/in/larissa-mansur/",
    lead: "I ensure every learner and partner has a seamless experience on Lakshfunded.",
    paragraphs: [
      "From curating course details and verifying promotional links to supporting partner onboarding, I manage day-to-day platform operations.",
      "Our mission is straightforward: bring exclusive course discounts from multiple educational companies under one trusted platform.",
    ],
  },
];

export default function PeoplePage() {
  return (
    <div className="w-full overflow-x-hidden px-[7%] pt-[6%]">
      <Reveal variant="anim2">
        <h1 className="font-display text-[48px] font-semibold leading-[1.05em] tracking-[-0.02em] text-[#444444] md:text-[76px] xl:text-[92px]">
          People
        </h1>
      </Reveal>

      <Reveal variant="anim2" delay={100}>
        <p className="mt-6 max-w-[900px] font-sans text-[20px] font-light leading-[1.5em] text-[#444444] md:text-[26px]">
          We act as a bridge between educational companies and students—working
          directly with course providers to verify promotional links, highlight
          original vs. discounted prices, and make online learning more
          affordable for everyone.
        </p>
      </Reveal>

      <div className="mt-[70px]">
        <Reveal variant="anim2">
          <h2 className="gradient-text font-display text-[32px] font-medium md:text-[40px]">
            Meet the team
          </h2>
        </Reveal>

        <div className="mt-[44px] flex flex-col gap-[64px]">
          {TEAM.map((person, idx) => (
            <Reveal key={person.name} variant="anim2" delay={idx * 60}>
              <article className="grid grid-cols-1 items-start gap-8 border-b border-[#CFC8B8] pb-12 md:grid-cols-[320px_1fr] lg:grid-cols-[360px_1fr] lg:gap-14">
                <div className="overflow-hidden rounded-[20px] bg-[#D5DAE3]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={person.img}
                    alt={person.name}
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-[28px] font-medium text-[#1D1D1B] md:text-[34px]">
                      {person.name}
                    </h3>
                    <p className="mt-1 font-sans text-[16px] font-medium text-[#E87B35]">
                      {person.role}
                    </p>

                    <p className="mt-6 font-sans text-[20px] font-normal leading-[1.45] text-[#1D1D1B] md:text-[22px]">
                      {person.lead}
                    </p>

                    <div className="mt-4 flex flex-col gap-3 font-sans text-[17px] font-light leading-[1.6] text-[#444444]">
                      {person.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <a
                      href={person.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full border border-[#444444] px-6 py-2.5 font-metropolis text-[13px] font-medium uppercase tracking-[0.06em] text-[#1D1D1B] transition-colors hover:border-[#E87B35] hover:bg-[#E87B35] hover:text-white"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
