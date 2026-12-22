"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SmartLink } from "@/components/SmartLink";
import { photos, type PhotoKey } from "@/lib/site";
import type { PipelineScene } from "./pipelineScene";

const stops: { label: string; title: string; text: string; slug: string; link: string; photo: PhotoKey }[] = [
  {
    label: "Wellhead",
    title: "Equipment and spares at the wellhead",
    text: "Valves, pumps, wellhead components and spare parts, sourced to your datasheet.",
    slug: "oilfield-equipment-spare-parts",
    link: "View equipment trading",
    photo: "pumpjack",
  },
  {
    label: "Station",
    title: "Technical reviews for pipelines and stations",
    text: "Our engineers review design, operation and maintenance, then recommend what to do next.",
    slug: "oil-gas-facilities-consultancy",
    link: "View facilities consultancy",
    photo: "valve",
  },
  {
    label: "Chemicals",
    title: "Oilfield chemicals in bulk and drums",
    text: "Corrosion inhibitors, demulsifiers and flow improvers, supplied with safety data sheets.",
    slug: "oilfield-chemicals-trading",
    link: "View oilfield chemicals",
    photo: "pipeline",
  },
  {
    label: "Water",
    title: "Chemicals for water treatment plants",
    text: "Treatment and purification chemicals for industrial and municipal water.",
    slug: "water-treatment-chemicals",
    link: "View water treatment",
    photo: "refinery",
  },
  {
    label: "Port",
    title: "Import and export through the port",
    text: "General trading beyond oil and gas, so one order can cover the whole project.",
    slug: "general-trading-import-export",
    link: "View import and export",
    photo: "port",
  },
];

/** Home: a pinned 3D pipeline. Scrolling moves the camera and the fluid from the wellhead to the port. */
export function PipelineJourney() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<PipelineScene | null>(null);
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [playing, setPlaying] = useState(true);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = section.current;
    const host = stage.current;
    if (!el || !host) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let gone = false;
    let started = false;
    let onScreen = false;

    const update = () => {
      const r = el.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(host.parentElement!).top) || 0;
      const p = Math.min(1, Math.max(0, (top - r.top) / (r.height - host.clientHeight)));
      setActive(Math.round(p * (stops.length - 1)));
      scene.current?.setProgress(p);
    };

    // three.js is only downloaded when the section is about one screen away
    const near = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting || started) return;
        started = true;
        near.disconnect();
        try {
          const { createPipelineScene } = await import("./pipelineScene");
          if (gone) return;
          scene.current = createPipelineScene(host, reduced);
          setStill(reduced);
          update();
          scene.current.setVisible(onScreen);
          setStatus("ready");
        } catch {
          if (!gone) setStatus("failed"); // no WebGL: the photographs below take over
        }
      },
      { rootMargin: "100% 0px" },
    );
    const seen = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      scene.current?.setVisible(onScreen);
    });
    near.observe(el);
    seen.observe(el);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      gone = true;
      near.disconnect();
      seen.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  const goTo = (i: number) => {
    const el = section.current;
    const host = stage.current;
    if (!el || !host) return;
    const top = parseFloat(getComputedStyle(host.parentElement!).top) || 0;
    const start = el.getBoundingClientRect().top + window.scrollY - top;
    window.scrollTo({ top: start + (i / (stops.length - 1)) * (el.offsetHeight - host.clientHeight) });
  };

  return (
    <section ref={section} className="relative h-[520svh] bg-deep text-white" aria-label="From the wellhead to the port">
      <div className="sticky top-[var(--header-h)] h-[calc(100svh-var(--header-h))] overflow-hidden">
        <div ref={stage} aria-hidden className={`absolute inset-0 transition-opacity duration-700 ${status === "ready" ? "opacity-100" : "opacity-0"}`} />
        {status === "failed" &&
          stops.map((s, i) => (
            <Image key={s.slug} src={photos[s.photo].src} alt="" fill sizes="100vw" className={`object-cover transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`} />
          ))}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-t from-deep via-deep/70 via-40% to-transparent to-65% lg:bg-linear-to-r lg:via-deep/60 lg:via-35% lg:to-60%" />

        <div className="wrap relative flex h-full flex-col justify-end pb-6 lg:justify-between lg:py-14">
          <h2 className="font-display text-[clamp(20px,1.7vw,26px)] font-medium tracking-tight max-lg:mb-4">From the wellhead to the port</h2>

          <div className="grid lg:max-w-[460px]">
            {stops.map((s, i) => (
              <div
                key={s.slug}
                className={`col-start-1 row-start-1 self-end transition-[opacity,translate,visibility] duration-500 ease-[var(--ease-out)] lg:self-center ${
                  i === active ? "visible opacity-100" : `invisible opacity-0 ${i < active ? "-translate-y-6" : "translate-y-6"}`
                }`}
              >
                <h3 className="font-display text-[clamp(30px,4vw,56px)] font-normal leading-[1.05] tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-4 max-w-[40ch] text-[17px] leading-relaxed text-white/80">{s.text}</p>
                <SmartLink href={`/services/${s.slug}`} whenHidden="hide" className="btn btn-primary mt-6">
                  {s.link} <span className="arrow" aria-hidden>→</span>
                </SmartLink>
              </div>
            ))}
          </div>

          <div className="flex items-end gap-4 max-lg:mt-6">
            <ol className="grid flex-1 grid-cols-5 gap-2 lg:max-w-[620px]">
              {stops.map((s, i) => (
                <li key={s.slug}>
                  <button type="button" onClick={() => goTo(i)} aria-current={i === active ? "step" : undefined} className="group block w-full cursor-pointer pt-4 pb-2 text-left">
                    <span className="block h-[3px] overflow-hidden rounded-full bg-white/25">
                      <span className={`block h-full origin-left bg-leaf-bright transition-transform duration-500 ease-[var(--ease-out)] ${i <= active ? "scale-x-100" : "scale-x-0"}`} />
                    </span>
                    <span className={`mt-2.5 block whitespace-nowrap text-[14px] transition-[color,opacity] ${i === active ? "text-white" : "text-white/70 group-hover:text-white max-sm:opacity-0"}`}>{s.label}</span>
                  </button>
                </li>
              ))}
            </ol>
            {status === "ready" && !still && (
              <button
                type="button"
                onClick={() => {
                  scene.current?.setPlaying(!playing);
                  setPlaying(!playing);
                }}
                aria-label={playing ? "Pause the animation" : "Play the animation"}
                className="mr-16 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-deep/60 text-white transition-colors hover:bg-white hover:text-deep lg:ml-auto"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden>
                  {playing ? <path d="M2 1h3.5v12H2zM8.5 1H12v12H8.5z" /> : <path d="M3 1l10 6-10 6z" />}
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
