import type { Metadata } from "next";
import blogPosts from "@/data/blog.json";
import { BlogClient } from "@/components/BlogClient";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides, learning resources, and updates on exclusive course discounts and educational partnerships from Lakshfunded.",
};

export default function BlogPage() {
  const summaries = blogPosts.map(({ id, slug, title, date, img, excerpt }) => ({
    id,
    slug,
    title,
    date,
    img,
    excerpt,
  }));

  return (
    <div className="w-full overflow-x-hidden px-[7%] pt-[6%]">
      <Reveal variant="anim2">
        <h1 className="font-display text-[48px] font-semibold leading-[1.05em] tracking-[-0.02em] text-[#444444] md:text-[76px] xl:text-[92px]">
          Blog
        </h1>
      </Reveal>

      <BlogClient posts={summaries} />
    </div>
  );
}
