import type { Metadata } from "next";
import { EnquiryCTA, PageHead, Photo } from "@/components/ui";
import { industries } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries we serve",
  description: "Oil and gas, energy, water treatment, industrial chemicals and trading.",
  alternates: { canonical: "/industries" },
};

export default function Industries() {
  return (
    <>
      <section className="wrap py-12 md:py-16">
        <PageHead
          eyebrow="Industries we serve"
          lines={["Five industries", "we know well"]}
          lead="Our consultancy and trading lines are built around the sectors where our clients work."
        />
      </section>

      <section className="wrap pb-24">
        <ul className="space-y-6">
          {industries.map((ind, i) => (
            <li key={ind.name} className="grid items-center gap-8 border-t border-line pt-6 md:grid-cols-12">
              <span className="text-[13px] tabular-nums text-muted md:col-span-1">0{i + 1}</span>
              <h2 className="font-display text-[clamp(30px,3.6vw,52px)] font-normal leading-[1.04] tracking-[-0.02em] md:col-span-4">{ind.name}</h2>
              <p className="text-[17px] leading-relaxed text-muted md:col-span-3">{ind.text}</p>
              <Photo k={ind.photo} className="aspect-[16/10] !rounded-2xl md:col-span-4" sizes="(max-width: 768px) 100vw, 33vw" />
            </li>
          ))}
        </ul>
      </section>

      <EnquiryCTA />
    </>
  );
}
