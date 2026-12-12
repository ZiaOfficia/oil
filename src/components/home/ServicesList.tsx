import Image from "next/image";
import { SmartLink } from "@/components/SmartLink";
import { isLive, photos, services } from "@/lib/site";

/** Home 3: the eight registered activities. */
export function ServicesList() {
  const linked = isLive("/services");
  return (
    <section className="wrap py-24">
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="eyebrow">Our services</p>
          <h2 className="mt-4 font-display text-[clamp(34px,4.4vw,60px)] font-normal leading-[1.04] tracking-[-0.02em]">Eight registered activities</h2>
        </div>
        <p className="text-[17px] leading-relaxed text-muted md:col-span-4 md:col-start-9">
          Two consultancy services and six trading lines, covering advice, equipment, chemicals and general goods.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-12">
        <div className="photo-zoom relative hidden min-h-[420px] overflow-hidden rounded-[28px] md:col-span-4 md:block">
          <Image src={photos.valve.src} alt={photos.valve.alt} fill sizes="35vw" className="object-cover" />
        </div>
        <ul className="grid border-t border-line md:col-span-8 sm:grid-cols-2 sm:gap-x-8">
          {services.map((s) => (
            <li key={s.slug} className="border-b border-line">
              <SmartLink href={`/services/${s.slug}`} className="group grid grid-cols-[36px_1fr_auto] items-baseline gap-3 py-5">
                <span className="text-[13px] tabular-nums text-muted">{s.no}</span>
                <span className={`font-display text-[18px] font-medium leading-snug tracking-tight transition-colors duration-200 ${linked ? "group-hover:text-flare" : ""}`}>
                  {s.name}
                </span>
                {linked && (
                  <span aria-hidden className="transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1">
                    →
                  </span>
                )}
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
