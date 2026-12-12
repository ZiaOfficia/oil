"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";

type Category = { name: string; items: string[]; service: string };

/** transitions.dev "accordion": grid-rows height animation with a plus that morphs to a minus. */
export function ProductAccordion({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="border-t border-line">
      {categories.map((c, i) => {
        const isOpen = open === i;
        return (
          <li key={c.name} className="border-b border-line">
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              aria-controls={`cat-${i}`}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="flex items-baseline gap-4">
                <span className="text-[13px] tabular-nums text-muted">0{i + 1}</span>
                <span className="font-display text-[clamp(20px,2vw,26px)] font-medium tracking-tight group-hover:text-flare transition-colors">{c.name}</span>
              </span>
              <span className="relative grid size-9 shrink-0 place-items-center rounded-full border border-line" aria-hidden>
                <span className="absolute h-[1.5px] w-3.5 bg-ink" />
                <motion.span className="absolute h-3.5 w-[1.5px] bg-ink" animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }} transition={{ duration: 0.25 }} />
              </span>
            </button>
            <div
              id={`cat-${i}`}
              className="grid transition-[grid-template-rows] duration-[400ms] ease-[var(--ease-out)]"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <div className={`pb-8 pl-9 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}>
                  <ul className="flex flex-wrap gap-2">
                    {c.items.map((it) => (
                      <li key={it} className="rounded-full bg-paper-2 px-4 py-2 text-[14px]">
                        {it}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium">
                    <Link href={`/services/${c.service}`} className="link-draw">
                      About this service →
                    </Link>
                    <Link href={`/contact?service=${c.service}`} className="text-flare link-draw">
                      Request a quotation →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
