import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Partner with Lakshfunded to offer exclusive course discounts to students, or reach out for help with promotional links and deals.",
};

export default function ContactPage() {
  return (
    <div className="w-full overflow-x-hidden px-[7%] pt-[7%]">
      <Reveal variant="anim2">
        <h1 className="font-display text-[48px] font-semibold leading-[1.05em] tracking-[-0.02em] text-[#444444] md:text-[76px] xl:text-[92px]">
          Let&apos;s bring learners
          <br />
          better deals.
        </h1>
      </Reveal>

      <div className="h-[36px] md:h-[55px]" />

      <Reveal variant="anim2" delay={80}>
        <h2 className="gradient-text max-w-[660px] font-display text-[28px] font-normal leading-[1.2em] md:text-[42px]">
          Partner with us or reach out for support.
        </h2>
      </Reveal>

      <Reveal variant="anim2" delay={140}>
        <p className="mt-5 max-w-[780px] font-sans text-[20px] font-light leading-[1.45em] text-[#444444] md:text-[24px]">
          Are you an educational company or course provider looking to list
          exclusive discounted courses through a unique promotional link? Or a
          student looking for help with a course offer? Fill out the form below
          or email us directly at{" "}
          <a
            href="mailto:contact@lakshfunded.com"
            className="font-normal text-[#EA7F36] underline transition-colors hover:text-[#1D1D1B]"
          >
            contact@lakshfunded.com
          </a>
          .
        </p>
      </Reveal>

      <ContactForm />
    </div>
  );
}
