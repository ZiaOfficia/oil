import { SmartLink } from "@/components/SmartLink";
import { Photo } from "@/components/ui";
import { site } from "@/lib/site";

/** Home 2: who we are, a type moment beside a photograph. */
export function Intro() {
  return (
    <section className="wrap grid items-center gap-12 py-24 md:min-h-[100dvh] md:grid-cols-12">
      <div className="md:col-span-7">
        <p className="eyebrow">Who we are</p>
        <p className="mt-6 font-display text-[clamp(28px,3.4vw,50px)] font-light leading-[1.14] tracking-[-0.015em]">
          We are a UAE technical support and trading company. Engineers advise on your facilities and projects, and our trading desk
          supplies the equipment and chemicals they run on, <span className="text-flare">so one partner covers both.</span>
        </p>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <SmartLink href="/about" whenHidden="hide" className="inline-flex items-center gap-2 text-[16px] font-medium link-draw">
            About the company <span aria-hidden>→</span>
          </SmartLink>
          <a href={site.profilePdf} download className="inline-flex items-center gap-2 text-[16px] font-medium link-draw">
            Download company profile <span aria-hidden>↓</span>
          </a>
        </div>
      </div>
      <Photo k="risers" className="aspect-[4/5] md:col-span-5" sizes="(max-width: 768px) 100vw, 40vw" />
    </section>
  );
}
