import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import blogPosts from "@/data/blog.json";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto w-full max-w-[920px] px-[7%] pt-[6%]">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 font-metropolis text-[13px] font-medium uppercase tracking-[0.06em] text-[#444444] transition-colors hover:text-[#EA7F36]"
      >
        <span>&larr; Back to Blog</span>
      </Link>

      <div className="mt-8 font-sans text-[17px] font-light text-[#EA7F36]">
        {post.date}
      </div>

      <h1 className="gradient-text mt-3 font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[48px]">
        {post.title}
      </h1>

      {post.img && (
        <div className="mt-8 overflow-hidden rounded-[20px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.img}
            alt={post.title}
            className="max-h-[480px] w-full object-cover"
          />
        </div>
      )}

      <div
        className="prose-boost mt-10"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </article>
  );
}
