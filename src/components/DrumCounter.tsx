"use client";

import { useEffect, useRef, useState } from "react";

/**
 * transitions.dev "spinning counter": each digit is a vertical drum of 0-9
 * that rolls to its value once the figure scrolls into view, staggered right-to-left.
 */
export function DrumCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  const digits = value.toLocaleString("en-US").split("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let digitIndex = 0;
  return (
    <span ref={ref} className="inline-flex tabular-nums leading-none" aria-label={`${value.toLocaleString("en-US")}${suffix}`}>
      {digits.map((ch, i) => {
        if (!/\d/.test(ch)) return <span key={i} aria-hidden>{ch}</span>;
        const n = Number(ch);
        const delay = (digits.length - i) * 70 + digitIndex++ * 10;
        return (
          <span key={i} aria-hidden className="relative inline-block h-[1em] overflow-hidden" style={{ width: "0.62em" }}>
            <span
              className="absolute inset-x-0 top-0 flex flex-col"
              style={{
                transform: `translateY(${on ? -n : 0}em)`,
                transition: `transform 1400ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
              }}
            >
              {Array.from({ length: 10 }, (_, d) => (
                <span key={d} className="h-[1em] text-center">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      {suffix && <span aria-hidden className="text-flare">{suffix}</span>}
    </span>
  );
}
