"use client";

import { useMemo, useState } from "react";

export interface PortfolioCompany {
  id: string;
  title: string;
  description: string;
  href: string;
  img: string;
  hq: string[];
  vertical: string[];
}

interface PortfolioClientProps {
  hqOptions: string[];
  verticalOptions: string[];
  companies: PortfolioCompany[];
}

export function PortfolioClient({
  hqOptions,
  verticalOptions,
  companies,
}: PortfolioClientProps) {
  const [hq, setHq] = useState("");
  const [vertical, setVertical] = useState("");

  const filtered = useMemo(() => {
    return companies.filter((c) => {
      const matchHq = !hq || c.hq.includes(hq);
      const matchVert = !vertical || c.vertical.includes(vertical);
      return matchHq && matchVert;
    });
  }, [companies, hq, vertical]);

  const hasFilter = Boolean(hq || vertical);

  return (
    <div className="mt-10 w-full">
      {/* Filters matching JetSmartFilters layout */}
      <div className="flex flex-wrap items-end gap-6 border-b border-[#CFC8B8] pb-8">
        <div className="flex min-w-[200px] flex-col gap-2">
          <label
            htmlFor="filter-hq"
            className="font-sans text-[14px] font-medium uppercase tracking-[0.06em] text-[#444444]"
          >
            Region
          </label>
          <select
            id="filter-hq"
            value={hq}
            onChange={(e) => setHq(e.target.value)}
            className="rounded-full border border-[#444444]/40 bg-transparent px-5 py-2.5 font-sans text-[15px] text-[#1D1D1B] outline-none transition-colors focus:border-[#E87B35]"
          >
            <option value="">Select...</option>
            {hqOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="flex min-w-[200px] flex-col gap-2">
          <label
            htmlFor="filter-vertical"
            className="font-sans text-[14px] font-medium uppercase tracking-[0.06em] text-[#444444]"
          >
            Category
          </label>
          <select
            id="filter-vertical"
            value={vertical}
            onChange={(e) => setVertical(e.target.value)}
            className="rounded-full border border-[#444444]/40 bg-transparent px-5 py-2.5 font-sans text-[15px] text-[#1D1D1B] outline-none transition-colors focus:border-[#E87B35]"
          >
            <option value="">Select...</option>
            {verticalOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {hasFilter && (
          <button
            type="button"
            onClick={() => {
              setHq("");
              setVertical("");
            }}
            className="cursor-pointer rounded-full border border-[#E87B35] px-5 py-2.5 font-sans text-[14px] text-[#E87B35] transition-colors hover:bg-[#E87B35] hover:text-white"
          >
            Remove filters
          </button>
        )}
      </div>

      {/* 3-col Desktop / 2-col Tablet / 1-col Mobile Grid */}
      {filtered.length === 0 ? (
        <p className="mt-12 font-sans text-[18px] font-light text-[#444444]">
          No matching courses or partners found
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((company) => (
            <a
              key={company.id}
              href={company.href}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-card flex min-h-[380px] flex-col items-center justify-start text-center"
            >
              <div className="flex h-[240px] w-full items-end justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={company.img}
                  alt={company.title}
                  loading="lazy"
                  className="portfolio-image h-[240px] w-full object-contain object-bottom"
                />
              </div>

              <h2 className="gradient-text mt-4 font-sans text-[28px] font-medium uppercase leading-[1.2] tracking-[-0.03em] md:text-[32px]">
                {company.title}
              </h2>

              <p className="portfolio-text mt-1 max-w-[360px] font-sans text-[17px] font-light leading-[1.45] text-[#4F4039]">
                {company.description}
              </p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
