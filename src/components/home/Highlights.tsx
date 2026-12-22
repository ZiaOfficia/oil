import { DrumCounter } from "@/components/DrumCounter";
import { highlights } from "@/lib/site";

/** Home 4: business highlights band, digits roll in once. */
export function Highlights() {
  return (
    <section className="bg-deep text-white">
      <div className="wrap flex min-h-[70dvh] flex-col justify-center py-24">
        <p className="eyebrow !text-white/55">Business highlights</p>
        <h2 className="mt-4 max-w-[20ch] font-display text-[clamp(34px,4.4vw,60px)] font-normal leading-[1.04] tracking-[-0.02em]">
          Consultancy and supply under one licence
        </h2>
        <dl className="mt-16 grid grid-cols-2 gap-y-12 md:grid-cols-4">
          {highlights.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end border-l-2 border-leaf-bright pl-6 even:border-sky-bright">
              <dt className="mt-3 max-w-[20ch] text-[15px] text-white/65">{f.label}</dt>
              <dd className="font-display text-[clamp(48px,6vw,88px)] font-light tracking-[-0.03em]">
                <DrumCounter value={f.value} suffix={f.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
