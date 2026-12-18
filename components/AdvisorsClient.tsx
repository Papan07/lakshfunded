"use client";

import { useMemo, useState } from "react";

export interface AdvisorItem {
  name: string;
  linkedin: string;
  img: string;
  bio: string;
  tags: string[];
}

const PRIMARY_CHIPS = [
  "Acquisition",
  "B2B Sales",
  "B2C",
  "Brand",
  "Cloud",
  "Company Culture",
  "Cyber",
  "Data",
  "Design",
  "Engineering",
  "Finance",
  "Fundraising",
];

const EXTRA_CHIPS = [
  "Growth",
  "Human Resources",
  "Leadership",
  "Marketplace",
  "Monetization",
  "Operations",
  "Product Development",
  "Retention",
  "SEO",
  "Strategy",
  "Strategy & Planning",
];

export function AdvisorsClient({ advisors }: { advisors: AdvisorItem[] }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [showAllChips, setShowAllChips] = useState(false);

  const toggleChip = (tag: string) => {
    setSelected((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filtered = useMemo(() => {
    if (selected.length === 0) return advisors;
    return advisors.filter((a) => selected.some((tag) => a.tags.includes(tag)));
  }, [advisors, selected]);

  const chipsToShow = showAllChips
    ? [...PRIMARY_CHIPS, ...EXTRA_CHIPS]
    : PRIMARY_CHIPS;

  return (
    <div className="bfa mt-10">
      <div className="bfa-chips">
        {chipsToShow.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => toggleChip(tag)}
            className={`bfa-chip ${selected.includes(tag) ? "on" : ""}`}
          >
            {tag}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowAllChips((v) => !v)}
          className="bfa-chip more"
        >
          {showAllChips ? "Show Less" : "Show More"}
        </button>
      </div>

      <div className="bfa-grid">
        {filtered.map((advisor) => (
          <article key={advisor.name} className="bfa-card">
            <a
              href={advisor.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="bfa-ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={advisor.img} alt={advisor.name} loading="lazy" />
              </div>
            </a>
            <div className="bfa-n">
              <a
                href={advisor.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {advisor.name}
              </a>
            </div>
            <p className="bfa-b">{advisor.bio}</p>
            <div className="bfa-p">
              {advisor.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
