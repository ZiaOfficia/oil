import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, EnquiryCTA, PageHead, Photo } from "@/components/ui";
import { services, site, waLink } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: s.name, description: s.intro, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const i = services.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = services[i];
  const next = services[(i + 1) % services.length];

  return (
    <>
      <section className="wrap py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-8 text-[14px] text-muted">
          <Link href="/services" className="link-draw">Services</Link> <span aria-hidden>/</span> {s.group}
        </nav>
        <PageHead eyebrow={`${s.no} · ${s.group}`} lines={[s.name]} lead={s.intro}>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href={`/contact?service=${s.slug}`} className="btn btn-primary justify-center">
              Enquire about this <Arrow />
            </Link>
            <a href={waLink(`Hello, I have an enquiry about ${s.name}.`)} target="_blank" rel="noopener" className="btn btn-ghost justify-center">
              WhatsApp
            </a>
          </div>
        </PageHead>
        <Photo k={s.photo} className="mt-12 aspect-[16/9] md:aspect-[21/9]" sizes="100vw" priority enter="240ms" />
      </section>

      <section className="wrap grid gap-12 py-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="eyebrow">Scope</p>
          <h2 className="mt-4 font-display text-[clamp(30px,3.4vw,46px)] font-normal leading-[1.06] tracking-[-0.02em]">What this covers</h2>
          <p className="mt-6 text-[16px] text-muted">
            <span className="font-medium text-ink">For:</span> {s.forWho}
          </p>
        </div>
        <ul className="border-t border-line md:col-span-7 md:col-start-6">
          {s.scope.map((item, n) => (
            <li key={item} className="grid grid-cols-[40px_1fr] gap-4 border-b border-line py-5 text-[18px]">
              <span className="text-[13px] tabular-nums text-flare">0{n + 1}</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-20">
        <div className="grid gap-6 rounded-[28px] bg-paper-2 p-8 md:grid-cols-3 md:p-12">
          {[
            ["Send your requirement", "Share a spec sheet, part numbers or a short description by form, email or WhatsApp."],
            ["Get a clear quotation", "We confirm availability, lead time and price, usually within one working day."],
            ["Delivered with documents", "Certificates, data sheets and shipping papers come with every order."],
          ].map(([t, d], n) => (
            <div key={t}>
              <span className="text-[13px] tabular-nums text-flare">Step {n + 1}</span>
              <p className="mt-2 font-display text-[21px] font-medium">{t}</p>
              <p className="mt-2 text-[15px] text-muted">{d}</p>
            </div>
          ))}
        </div>
        <Link href={`/services/${next.slug}`} className="group mt-10 flex items-baseline justify-between gap-6 border-y border-line py-8">
          <span className="text-[14px] text-muted">Next service</span>
          <span className="font-display text-[clamp(22px,2.6vw,34px)] font-medium tracking-tight group-hover:text-flare transition-colors">
            {next.name} <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </Link>
      </section>

      <EnquiryCTA title={`Need ${s.group === "Consultancy" ? "advice" : "a quotation"}? Email ${s.group === "Consultancy" ? site.email : site.salesEmail} or send the form.`} service={s.slug} />
    </>
  );
}
