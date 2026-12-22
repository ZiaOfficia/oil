import Image from "next/image";
import { SmartLink } from "@/components/SmartLink";
import { isLive, nav, services, site, waLink } from "@/lib/site";
import logo from "@/logo/logo1.png";

export function Footer() {
  return (
    <footer className="bg-petrol text-white/80">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="inline-block rounded-xl bg-white px-4 py-3">
            <Image src={logo} alt={`${site.name} logo`} sizes="200px" className="h-auto w-[200px]" />
          </div>
          <p className="mt-4 text-[13px] text-white/50">{site.legalName}</p>
          <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed">{site.tagline}.</p>
          <ul className="mt-6 space-y-1.5 text-[15px]">
            <li>
              <a href={`mailto:${site.email}`} className="text-white link-draw">{site.email}</a>
            </li>
            <li>
              <a href={`mailto:${site.salesEmail}`} className="text-white link-draw">{site.salesEmail}</a>
            </li>
            <li>
              <a href={site.phoneHref} className="text-white link-draw">{site.phone}</a>
            </li>
            <li>
              <a href={waLink()} target="_blank" rel="noopener" className="text-white link-draw">WhatsApp</a>
            </li>
            <li className="text-white/60">{site.address}</li>
          </ul>
        </div>
        <div className="md:col-span-5">
          <p className="eyebrow !text-white/50">Services</p>
          <ul className="mt-4 grid gap-2 text-[15px] sm:grid-cols-2 sm:gap-x-8">
            {services.map((s) => (
              <li key={s.slug}>
                <SmartLink href={`/services/${s.slug}`} className="link-draw hover:text-white">
                  {s.name}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow !text-white/50">Company</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            {nav.filter((n) => isLive(n.href)).map((n) => (
              <li key={n.href}>
                <SmartLink href={n.href} className="link-draw hover:text-white">
                  {n.label}
                </SmartLink>
              </li>
            ))}
            <li>
              <a href={site.profilePdf} download className="link-draw hover:text-white">
                Company profile (PDF)
              </a>
            </li>
          </ul>
          <p className="eyebrow mt-8 !text-white/50">Follow</p>
          <ul className="mt-4 flex gap-5 text-[15px]">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener" className="link-draw hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-col gap-2 border-t border-white/10 py-6 text-[12px] text-white/45 md:flex-row md:justify-between md:gap-10">
        <p className="shrink-0">© 2026 {site.legalName}. All rights reserved.</p>
        <p className="md:text-right">
          Photographs via Wikimedia Commons: Divulgação Petrobras / ABr (CC BY 3.0 BR), FrogsLegs71 (CC BY-SA 3.0), Thuringius (CC0), Sw257 (CC BY-SA 4.0),
          Chareinity (CC BY-SA 4.0), Shixart1985 (CC BY 2.0), Rjcastillo (CC BY-SA 3.0), Farid mernissi (CC BY-SA 4.0).
        </p>
      </div>
    </footer>
  );
}
