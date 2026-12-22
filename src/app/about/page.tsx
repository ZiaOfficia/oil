import type { Metadata } from "next";
import { EnquiryCTA, Photo } from "@/components/ui";
import { PageHead } from "@/components/ui";
import { services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: `Company overview, mission, vision and credentials of ${site.legalName}.`,
  alternates: { canonical: "/about" },
};

const objectives = [
  "Give operators and contractors one partner for technical advice and supply",
  "Source equipment and chemicals that meet the specification the first time",
  "Deliver with complete documentation: certificates, data sheets and traceability",
  "Build long-term accounts across the Gulf and international markets",
];

export default function About() {
  const credentials = [
    { k: "Legal name", v: site.legalName },
    { k: "Company form", v: site.licence.form },
    { k: "Licensing authority", v: site.licence.authority },
    { k: "Licence number", v: site.licence.number },
    { k: "Registered activities", v: `${services.length} (see Services)` },
    { k: "Registered address", v: site.address },
  ].filter((c) => !c.v.includes("TODO")); // unconfirmed details stay off the page

  return (
    <>
      <section className="wrap py-12 md:py-16">
        <PageHead
          eyebrow="About us"
          lines={["Technical support", "and trading for", "oil and gas"]}
          lead="We combine engineering consultancy with a trading desk, so the people who advise on your facility can also supply what it needs."
        />
        <Photo k="refinery" className="mt-12 aspect-[16/9] md:aspect-[21/9]" sizes="100vw" priority enter="240ms" />
      </section>

      {/* Overview */}
      <section className="wrap grid gap-12 py-24 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="eyebrow">Company overview</p>
          <h2 className="mt-4 font-display text-[clamp(32px,3.6vw,48px)] font-normal leading-[1.06] tracking-[-0.02em]">What we do</h2>
        </div>
        <div className="space-y-5 text-[18px] leading-relaxed md:col-span-7 md:col-start-6">
          <p>
            {site.legalName} is a free zone company in the United Arab Emirates. We provide oil and gas facilities consultancy and project
            management consultancy, and we trade oilfield and natural gas equipment, spare parts, oilfield chemicals and water treatment
            chemicals.
          </p>
          <p className="text-muted">
            Our general trading, wholesale and import and export licences let us source beyond oil and gas, so a single purchase order can
            cover the technical items and the general supplies a project needs.
          </p>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="wrap pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[28px] bg-paper-2 p-8 md:p-12">
            <p className="eyebrow">Mission</p>
            <p className="mt-5 font-display text-[clamp(24px,2.4vw,34px)] font-light leading-[1.2]">
              Keep our clients&apos; facilities running with sound technical advice and reliable supply of the right equipment and chemicals.
            </p>
          </div>
          <div className="rounded-[28px] bg-deep p-8 text-white md:p-12">
            <p className="eyebrow !text-white/55">Vision</p>
            <p className="mt-5 font-display text-[clamp(24px,2.4vw,34px)] font-light leading-[1.2]">
              To be the first call for oil, gas and water operators in the region who want consultancy and supply from one trusted partner.
            </p>
          </div>
        </div>
      </section>

      {/* Objectives + credentials */}
      <section className="wrap grid gap-16 pb-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow">Business objectives</p>
          <ol className="mt-6 border-t border-line">
            {objectives.map((o, i) => (
              <li key={o} className="grid grid-cols-[40px_1fr] gap-4 border-b border-line py-5 text-[17px]">
                <span className="text-[13px] tabular-nums text-sky">0{i + 1}</span>
                {o}
              </li>
            ))}
          </ol>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="eyebrow">Company profile and credentials</p>
          <dl className="mt-6 border-t border-line">
            {credentials.map((c) => (
              <div key={c.k} className="grid grid-cols-[minmax(140px,40%)_1fr] gap-4 border-b border-line py-4 text-[15px]">
                <dt className="text-muted">{c.k}</dt>
                <dd>{c.v}</dd>
              </div>
            ))}
          </dl>
          <a href={site.profilePdf} download className="btn btn-ghost mt-8">
            Download company profile (PDF) <span aria-hidden>↓</span>
          </a>
        </div>
      </section>

      <EnquiryCTA />
    </>
  );
}
