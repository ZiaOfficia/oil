import Image from "next/image";
import Link from "next/link";
import { isLive, photos, waLink, type PhotoKey } from "@/lib/site";

type CSS = React.CSSProperties;

/** Page opening: eyebrow, headline lines that rise in, lead paragraph. */
export function PageHead({ eyebrow, lines, lead, children }: { eyebrow: string; lines: string[]; lead?: string; children?: React.ReactNode }) {
  return (
    <div className="grid gap-8 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <p className="eyebrow" data-enter style={{ "--d": "0ms" } as CSS}>
          {eyebrow}
        </p>
        <h1 className="mt-4 font-display text-[clamp(38px,5vw,72px)] font-normal leading-[1.03] tracking-[-0.02em]">
          {lines.map((l, i) => (
            <span key={l} className="rise-line" style={{ "--i": i } as CSS}>
              <span>{l}</span>
            </span>
          ))}
        </h1>
      </div>
      {(lead || children) && (
        <div className="md:col-span-4 md:col-start-9" data-enter style={{ "--d": "400ms" } as CSS}>
          {lead && <p className="text-[18px] leading-relaxed text-muted">{lead}</p>}
          {children}
        </div>
      )}
    </div>
  );
}

export function Photo({ k, className = "", sizes = "50vw", priority = false, enter }: { k: PhotoKey; className?: string; sizes?: string; priority?: boolean; enter?: string }) {
  const p = photos[k];
  return (
    <div className={`photo-zoom relative overflow-hidden rounded-[28px] ${className}`} {...(enter ? { "data-enter": "", style: { "--d": enter } as CSS } : {})}>
      <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

export function Arrow() {
  return (
    <span className="arrow" aria-hidden>
      →
    </span>
  );
}

/** Closing enquiry block used on every page. */
export function EnquiryCTA({ title = "Tell us what you need. We reply within one working day.", service }: { title?: string; service?: string }) {
  return (
    <section className="wrap pb-24">
      <div className="grid gap-8 rounded-[28px] bg-petrol px-8 py-16 text-white md:grid-cols-12 md:items-center md:px-14">
        <h2 className="font-display text-[clamp(28px,3.4vw,46px)] font-normal leading-[1.08] tracking-[-0.02em] md:col-span-7">{title}</h2>
        <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
          {isLive("/contact") ? (
            <>
              <Link href={service ? `/contact?service=${service}` : "/contact"} className="btn btn-primary justify-center">
                Send an enquiry <Arrow />
              </Link>
              <a href={waLink()} target="_blank" rel="noopener" className="btn btn-ghost justify-center">
                Chat on WhatsApp
              </a>
            </>
          ) : (
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-primary justify-center">
              Enquire on WhatsApp <Arrow />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
