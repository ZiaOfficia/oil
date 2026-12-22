import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { PageHead } from "@/components/ui";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Contact ${site.legalName} by enquiry form, email, phone or WhatsApp.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const channels = [
    { k: "General", v: site.email, href: `mailto:${site.email}` },
    { k: "Sales", v: site.salesEmail, href: `mailto:${site.salesEmail}` },
    { k: "Phone", v: site.phone, href: site.phoneHref },
    { k: "WhatsApp", v: "Chat with our enquiry desk", href: waLink(), external: true },
    { k: "Address", v: site.address },
    { k: "Hours", v: site.hours },
  ];

  return (
    <>
      <section className="wrap py-12 md:py-16">
        <PageHead eyebrow="Contact us" lines={["Send us your", "enquiry"]} lead="Tell us what you need. We reply within one working day." />
      </section>

      <section className="wrap grid gap-14 pb-20 md:grid-cols-12">
        <div className="md:col-span-5" data-enter style={{ "--d": "380ms" } as React.CSSProperties}>
          <dl className="border-t border-line">
            {channels.map((c) => (
              <div key={c.k} className="grid grid-cols-[110px_1fr] gap-4 border-b border-line py-5">
                <dt className="text-[14px] text-muted">{c.k}</dt>
                <dd className="text-[17px]">
                  {c.href ? (
                    <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener" } : {})} className="link-draw">
                      {c.v}
                    </a>
                  ) : (
                    c.v
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="md:col-span-7" data-enter style={{ "--d": "260ms" } as React.CSSProperties}>
          <Suspense fallback={<div className="min-h-[560px] rounded-[28px] border border-line bg-white/50" />}>
            <ContactForm />
          </Suspense>
        </div>
      </section>

      <section className="wrap pb-24">
        <div className="overflow-hidden rounded-[28px] border border-line">
          <iframe
            title={`Map showing ${site.legalName}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
            className="block h-[420px] w-full grayscale-[0.3]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
