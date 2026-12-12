import { SmartLink } from "@/components/SmartLink";
import { Photo } from "@/components/ui";
import { industries, isLive } from "@/lib/site";

/** Home 5: industries we serve. */
export function IndustriesStrip() {
  const linked = isLive("/industries");
  return (
    <section className="wrap py-24">
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="eyebrow">Industries we serve</p>
          <h2 className="mt-4 font-display text-[clamp(34px,4.4vw,60px)] font-normal leading-[1.04] tracking-[-0.02em]">Five industries, one desk</h2>
        </div>
        <div className="md:col-span-4 md:col-start-9 md:text-right">
          <SmartLink href="/industries" whenHidden="hide" className="inline-flex items-center gap-2 text-[16px] font-medium link-draw">
            All industries <span aria-hidden>→</span>
          </SmartLink>
        </div>
      </div>
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {industries.map((ind) => (
          <li key={ind.name}>
            <SmartLink href="/industries" className={`group block ${linked ? "card-lift" : ""}`}>
              <Photo k={ind.photo} className="aspect-[3/4] !rounded-2xl" sizes="(max-width: 1024px) 50vw, 20vw" />
              <span className="mt-4 block font-display text-[19px] font-medium">{ind.name}</span>
              <span className="mt-1 block text-[14px] leading-relaxed text-muted">{ind.text}</span>
            </SmartLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
