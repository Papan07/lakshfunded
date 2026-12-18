import legalData from "@/data/legal.json";
import { Reveal } from "@/components/Reveal";

type LegalSlug = keyof typeof legalData;

export function LegalPage({ slug }: { slug: LegalSlug }) {
  const doc = legalData[slug];

  return (
    <div className="mx-auto w-full max-w-[960px] px-[7%] pt-[6%]">
      <Reveal variant="anim2">
        <h1 className="gradient-text font-display text-[36px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[56px]">
          {doc.title}
        </h1>
      </Reveal>

      <div
        className="prose-boost mt-10"
        dangerouslySetInnerHTML={{ __html: doc.contentHtml }}
      />
    </div>
  );
}
