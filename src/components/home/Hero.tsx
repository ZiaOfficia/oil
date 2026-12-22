import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui";
import { isLive, photos, site, waLink } from "@/lib/site";

type CSS = React.CSSProperties;
const headline = ["Oil and gas", "consultancy and", "oilfield supply"];

/** Home 1: split hero, text left, photograph right. */
export function Hero() {
  return (
    <section className="wrap grid min-h-[calc(100dvh-var(--header-h))] gap-10 pt-10 pb-12 md:grid-cols-12 md:pt-12 md:pb-16">
      <div className="flex flex-col md:col-span-5">
        <p className="eyebrow" data-enter style={{ "--d": "0ms" } as CSS}>
          {site.legalName}
        </p>
        <h1 className="mt-4 font-display text-[clamp(38px,4.6vw,68px)] font-normal leading-[1.03] tracking-[-0.02em]">
          {headline.map((l, i) => (
            <span key={l} className="rise-line" style={{ "--i": i } as CSS}>
              <span>{l}</span>
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-[42ch] text-[clamp(17px,1.4vw,20px)] leading-[1.5] text-muted" data-enter style={{ "--d": "420ms" } as CSS}>
          Facilities consultancy and project management, plus trading in oilfield equipment, spare parts, oilfield chemicals and water
          treatment chemicals for operators and contractors in the UAE and beyond.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row" data-enter style={{ "--d": "520ms" } as CSS}>
          {isLive("/contact") ? (
            <Link href="/contact" className="btn btn-primary justify-center">
              Send an enquiry <Arrow />
            </Link>
          ) : (
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-primary justify-center">
              Enquire on WhatsApp <Arrow />
            </a>
          )}
          {isLive("/services") && (
            <Link href="/services" className="btn btn-ghost justify-center">
              View our services
            </Link>
          )}
        </div>
      </div>

      <div className="relative min-h-[440px] md:col-span-6 md:col-start-7" data-enter style={{ "--d": "200ms" } as CSS}>
        <div className="photo-zoom absolute inset-0 rounded-[28px]">
          <Image src={photos.platform.src} alt={photos.platform.alt} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-[65%_center]" />
        </div>
        <div className="absolute bottom-6 left-6 w-[min(300px,calc(100%-48px))] rounded-2xl border border-line bg-paper p-5">
          <p className="flex items-center gap-2 text-[13px] text-muted">
            <span className="breathe inline-block size-2 rounded-full bg-leaf-bright" />
            Enquiry desk open
          </p>
          <p className="mt-2 font-display text-[18px] font-semibold leading-snug">Send a spec sheet, get a quotation within one working day</p>
        </div>
      </div>
    </section>
  );
}
