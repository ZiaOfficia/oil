import type { Metadata } from "next";
import { EnquiryCTA, PageHead, Photo } from "@/components/ui";

export const metadata: Metadata = {
  title: "Projects & expertise",
  description: "Project management capabilities, consultancy expertise and business portfolio.",
  alternates: { canonical: "/projects" },
};

const phases = [
  { name: "Define", text: "Scope, objectives, budget and risk register agreed with the owner." },
  { name: "Plan", text: "Schedule, procurement plan, vendor list and quality plan." },
  { name: "Execute", text: "Site supervision, vendor coordination and weekly progress reporting." },
  { name: "Control", text: "Cost, schedule and change control against the baseline." },
  { name: "Hand over", text: "Commissioning support, documentation and close-out report." },
];

const expertise = [
  "Facility integrity and condition assessment",
  "Pipeline and station technical review",
  "Procurement and vendor management",
  "Cost estimation and control",
  "HSE and regulatory compliance",
  "Commissioning and handover",
];

// TODO(client): replace with real projects (client type, location, scope, year). Do not publish invented projects.
const portfolio: { title: string; meta: string; photo: "pipeline" | "refinery" | "port" }[] = [];

export default function Projects() {
  return (
    <>
      <section className="wrap py-12 md:py-16">
        <PageHead
          eyebrow="Projects & expertise"
          lines={["Projects run to plan,", "from scope to handover"]}
          lead="Our project management consultancy brings structure to oil, gas and water projects of any size."
        />
        <Photo k="pipeline" className="mt-12 aspect-[16/9] md:aspect-[21/9]" sizes="100vw" priority enter="240ms" />
      </section>

      <section className="wrap py-20">
        <p className="eyebrow">Project management capabilities</p>
        <h2 className="mt-4 font-display text-[clamp(30px,3.6vw,48px)] font-normal leading-[1.06] tracking-[-0.02em]">How we run a project</h2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {phases.map((p, i) => (
            <li key={p.name} className="bg-paper p-6">
              <span className="text-[13px] tabular-nums text-flare">0{i + 1}</span>
              <p className="mt-2 font-display text-[22px] font-medium">{p.name}</p>
              <p className="mt-2 text-[15px] text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap grid gap-12 py-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="eyebrow">Consultancy expertise</p>
          <h2 className="mt-4 font-display text-[clamp(30px,3.6vw,48px)] font-normal leading-[1.06] tracking-[-0.02em]">Where we add value</h2>
        </div>
        <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-8 md:col-span-7 md:col-start-6">
          {expertise.map((e) => (
            <li key={e} className="border-b border-line py-5 text-[17px]">
              {e}
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-24">
        <p className="eyebrow">Business portfolio</p>
        {portfolio.length ? (
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {portfolio.map((p) => (
              <li key={p.title}>
                <Photo k={p.photo} className="aspect-[4/3] !rounded-2xl" sizes="33vw" />
                <p className="mt-4 font-display text-[20px] font-medium">{p.title}</p>
                <p className="text-[14px] text-muted">{p.meta}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 max-w-[60ch] text-[18px] leading-relaxed text-muted">
            Project references are available on request. Ask us for case details relevant to your facility or tender.
          </p>
        )}
      </section>

      <EnquiryCTA title="Planning a project? Tell us the scope and timeline." service="project-management-consultancy" />
    </>
  );
}
