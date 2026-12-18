"use client";

import Link from "next/link";
import { useState } from "react";

export interface BlogPostSummary {
  id: number;
  slug: string;
  title: string;
  date: string;
  img: string;
  excerpt: string;
}

export function BlogClient({ posts }: { posts: BlogPostSummary[] }) {
  const [visibleCount, setVisibleCount] = useState(4);
  const shown = posts.slice(0, visibleCount);
  const hasMore = visibleCount < posts.length;

  return (
    <div className="mt-12 w-full">
      <div className="grid grid-cols-1 gap-x-14 gap-y-16 md:grid-cols-2">
        {shown.map((post) => (
          <article
            key={post.slug}
            className="group flex min-h-[420px] flex-col justify-between gap-3"
          >
            <div className="flex flex-col gap-3">
              <Link href={`/blog/${post.slug}`}>
                <h2 className="gradient-text font-sans text-[27px] font-medium uppercase leading-[1.15] tracking-[-1px] md:text-[32px]">
                  {post.title}
                </h2>
              </Link>

              <div className="font-sans text-[17px] font-light text-[#EA7F36]">
                {post.date}
              </div>

              {post.img && (
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-1 block overflow-hidden rounded-[20px]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.img}
                    alt={post.title}
                    loading="lazy"
                    className="h-[260px] w-full max-w-[480px] rounded-[20px] object-cover transition-all duration-400 group-hover:saturate-0"
                  />
                </Link>
              )}

              <p className="mt-2 max-w-[520px] font-sans text-[17px] font-light leading-[1.55] text-[#4F4039]">
                {post.excerpt}
              </p>
            </div>

            <Link
              href={`/blog/${post.slug}`}
              aria-label={`Read ${post.title}`}
              className="mt-2 inline-flex w-fit items-center gap-2 transition-transform duration-200 group-hover:translate-x-1"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/2025/01/arrow-blog-post.svg"
                alt=""
                aria-hidden="true"
                className="h-5 w-auto"
              />
            </Link>
          </article>
        ))}
      </div>

      {hasMore && (
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 4)}
            className="cursor-pointer rounded-full bg-[#444444] px-[34px] py-[16px] font-display text-[13px] font-medium uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#2b2b2b]"
          >
            See more
          </button>
        </div>
      )}
    </div>
  );
}
