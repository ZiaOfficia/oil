import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryCTA, PageHead, Photo } from "@/components/ui";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our services",
  description: "Oil and gas facilities consultancy, project management consultancy, and trading in oilfield equipment, chemicals and general goods.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <section className="wrap py-12 md:py-16">
        <PageHead
          eyebrow="Our services"
          lines={["Two consultancy services,", "six trading lines"]}
          lead="Every registered business activity has its own page with its scope, who it is for and a direct enquiry option."
        />
      </section>

      {(["Consultancy", "Trading"] as const).map((group) => (
        <section key={group} className="wrap pb-20">
          <p className="eyebrow border-b border-line pb-4">{group}</p>
          <ul className={`mt-8 grid gap-6 sm:grid-cols-2 ${group === "Trading" ? "lg:grid-cols-3" : ""}`}>
            {services
              .filter((s) => s.group === group)
              .map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="card-lift group flex h-full flex-col rounded-[24px] border border-line bg-white/50 p-3">
                    <Photo k={s.photo} className="aspect-[16/10] !rounded-[18px]" sizes="(max-width: 640px) 100vw, 33vw" />
                    <div className="flex flex-1 flex-col p-4">
                      <span className="text-[13px] tabular-nums text-muted">{s.no}</span>
                      <span className="mt-1 font-display text-[21px] font-medium leading-snug tracking-tight group-hover:text-flare transition-colors">{s.name}</span>
                      <span className="mt-2 text-[15px] text-muted">{s.short}</span>
                      <span className="mt-auto pt-6 text-[14px] font-medium text-flare">
                        View service <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}

      <EnquiryCTA />
    </>
  );
}
