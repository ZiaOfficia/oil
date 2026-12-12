"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { services, site, waLink } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;
type State = "idle" | "sending" | "sent";

export function ContactForm() {
  const params = useSearchParams();
  const preset = services.some((s) => s.slug === params.get("service")) ? params.get("service")! : "";
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const [shake, setShake] = useState(0);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setShake((n) => n + 1); // transitions.dev "error state shake"
      form.reportValidity();
      return;
    }
    setError("");
    setState("sending");
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setState("sent");
    } catch (err) {
      setError((err as Error).message);
      setShake((n) => n + 1);
      setState("idle");
    }
  }

  function sendViaWhatsApp(form: HTMLFormElement | null) {
    if (!form) return;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const svc = services.find((s) => s.slug === d.service)?.name || "General enquiry";
    const text = `Hello ${site.name},\n\nName: ${d.name}\nCompany: ${d.company}\nService: ${svc}\n\n${d.message}`;
    window.open(waLink(text), "_blank", "noopener");
  }

  const field =
    "mt-2 w-full rounded-xl border border-line bg-white/70 px-4 py-3 text-[16px] font-normal outline-none transition-[border-color,box-shadow] duration-200 focus:border-ink focus:shadow-[0_0_0_3px_rgb(194_65_12/0.15)]";

  return (
    <div className="rounded-[28px] border border-line bg-white/50 p-6 md:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {state === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.4, ease }}
            className="flex min-h-[460px] flex-col items-start justify-center"
          >
            <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden>
              <circle cx="28" cy="28" r="27" fill="var(--color-flare)" />
              <motion.path d="M17 29l7 7 15-16" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.15, ease }} />
            </svg>
            <p className="mt-6 font-display text-[28px] font-medium">Enquiry received</p>
            <p className="mt-2 max-w-[36ch] text-muted">Thank you. We reply within one working day.</p>
            <button onClick={() => setState("idle")} className="mt-8 text-[15px] font-medium link-draw">
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key={`form-${shake}`}
            id="enquiry"
            noValidate
            onSubmit={onSubmit}
            initial={shake ? { x: 0 } : false}
            animate={shake ? { x: [0, -10, 9, -6, 4, 0] } : {}}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="grid gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-[14px] font-medium">
                Full name
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className="text-[14px] font-medium">
                Company
                <input name="company" autoComplete="organization" className={field} />
              </label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-[14px] font-medium">
                Work email
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
              <label className="text-[14px] font-medium">
                Phone (optional)
                <input name="phone" type="tel" autoComplete="tel" className={field} />
              </label>
            </div>
            <label className="text-[14px] font-medium">
              Service
              <select name="service" defaultValue={preset} className={field}>
                <option value="">General enquiry</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-[14px] font-medium">
              Your requirement
              <textarea name="message" required minLength={5} rows={5} placeholder="Product or service, quantity, delivery location and date" className={`${field} resize-none`} />
            </label>
            {/* honeypot */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            {error && (
              <p role="alert" className="rounded-xl bg-flare/10 px-4 py-3 text-[14px] text-flare-ink">
                {error}
              </p>
            )}

            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <button type="submit" disabled={state === "sending"} className="btn btn-primary justify-center disabled:opacity-70">
                {state === "sending" ? (
                  <>
                    <motion.span className="inline-block size-4 rounded-full border-2 border-white/40 border-t-white" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }} />
                    Sending
                  </>
                ) : (
                  <>
                    Send enquiry <span className="arrow" aria-hidden>→</span>
                  </>
                )}
              </button>
              <button type="button" onClick={(e) => sendViaWhatsApp(e.currentTarget.form)} className="btn btn-ghost justify-center">
                Send via WhatsApp
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
