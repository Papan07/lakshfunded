"use client";

import { useEffect, useRef, useState } from "react";

interface StatementItem {
  text: string;
  className: string;
}

const STATEMENTS: StatementItem[] = [
  {
    text: "Exclusive deals from trusted companies",
    className:
      "max-w-[1120px] font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#8d8a7f] min-[481px]:text-[29px] min-[801px]:text-[32px] min-[1025px]:text-[40px] min-[1900px]:text-[2.11vw]",
  },
  {
    text: "Special discounts through our platform",
    className:
      "max-w-[1114px] font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#8d8a7f] min-[481px]:text-[29px] min-[801px]:text-[32px] min-[1025px]:text-[40px] min-[1900px]:text-[2.11vw]",
  },
  {
    text: "Direct partnerships with leading brands",
    className:
      "max-w-[1092px] font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#bdb9ae] min-[481px]:text-[29px] min-[801px]:text-[32px] min-[1025px]:text-[40px] min-[1900px]:text-[2.11vw]",
  },
  {
    text: "One platform. Endless opportunities.",
    className:
      "mb-[35px] max-w-[1092px] font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#bdb9ae] min-[481px]:mb-[50px] min-[481px]:text-[29px] min-[801px]:mb-0 min-[801px]:text-[32px] min-[1025px]:text-[40px] min-[1900px]:text-[2.11vw]",
  },
];

const CHAR_INTERVAL_MS = 26;
const LINE_PAUSE_MS = 160;

export function TypewriterStatements() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>(() =>
    STATEMENTS.map(() => 0)
  );
  const [activeLine, setActiveLine] = useState<number>(0);
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const t = window.setTimeout(() => {
        setCounts(STATEMENTS.map((item) => item.text.length));
        setActiveLine(STATEMENTS.length - 1);
        setStarted(true);
        setCompleted(true);
      }, 0);
      return () => window.clearTimeout(t);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setStarted(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || completed) return;

    let lineIdx = 0;
    let charIdx = 0;
    let timerId: number | undefined;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      const targetLen = STATEMENTS[lineIdx].text.length;

      if (charIdx < targetLen) {
        charIdx += 1;
        const currentLine = lineIdx;
        const currentChar = charIdx;
        setActiveLine(currentLine);
        setCounts((prev) => {
          const next = [...prev];
          next[currentLine] = currentChar;
          return next;
        });
        timerId = window.setTimeout(tick, CHAR_INTERVAL_MS);
      } else if (lineIdx < STATEMENTS.length - 1) {
        lineIdx += 1;
        charIdx = 0;
        const nextLine = lineIdx;
        setActiveLine(nextLine);
        timerId = window.setTimeout(tick, LINE_PAUSE_MS);
      } else {
        setCompleted(true);
      }
    };

    timerId = window.setTimeout(tick, 120);
    return () => {
      cancelled = true;
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [started, completed]);

  return (
    <div ref={containerRef} className="flex flex-col gap-[16px]">
      {STATEMENTS.map((item, idx) => {
        const typedText = item.text.slice(0, counts[idx]);
        const showCaret = started && activeLine === idx;

        return (
          <h3 key={item.text} className={`relative ${item.className}`}>
            {/* Full invisible text reserves exact wrapped height for zero layout shift */}
            <span aria-hidden="true" className="invisible">
              {item.text}
            </span>
            <span className="sr-only">{item.text}</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              {typedText}
              {showCaret && (
                <span
                  className={`typewriter-caret ml-[2px] inline-block h-[0.84em] w-[2.5px] translate-y-[0.08em] bg-[#EA7F36] ${
                    completed ? "is-idle" : ""
                  }`}
                />
              )}
            </span>
          </h3>
        );
      })}
    </div>
  );
}
