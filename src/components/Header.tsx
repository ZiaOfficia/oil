"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { isLive, nav, services, site, waLink } from "@/lib/site";

const liveNav = nav.filter((n) => isLive(n.href));
const contactLive = isLive("/contact");
const enquiryHref = contactLive ? "/contact" : waLink();

const ease = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // close menus when the route changes (adjust state during render, no effect)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMega(false);
    setMobile(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setMega(false), setMobile(false));
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // "tooltip" timing from transitions.dev: delayed in, instant-ish out
  const open = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(true);
  };
  const close = () => {
    closeTimer.current = setTimeout(() => setMega(false), 120);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || mega || mobile ? "bg-paper/95 backdrop-blur border-b border-line" : "bg-paper border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-[var(--header-h)] items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-display text-[19px] font-semibold tracking-tight" aria-label={`${site.name} home`}>
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden>
            <rect width="26" height="26" rx="6" fill="var(--color-petrol)" />
            <path d="M5 9h9a4 4 0 0 1 4 4v8" stroke="var(--color-flare)" strokeWidth="3" fill="none" />
          </svg>
          {site.name}
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main">
          {liveNav.map((item) =>
            item.mega ? (
              <div key={item.href} className="relative" onMouseEnter={open} onMouseLeave={close}>
                <Link
                  href={item.href}
                  aria-expanded={mega}
                  onFocus={open}
                  className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] hover:bg-paper-2 transition-colors"
                >
                  {item.label}
                  <motion.svg width="10" height="10" viewBox="0 0 10 10" animate={{ rotate: mega ? 180 : 0 }} transition={{ duration: 0.25, ease }} aria-hidden>
                    <path d="M1.5 3.5 5 7l3.5-3.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  </motion.svg>
                </Link>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-[15px] hover:bg-paper-2 transition-colors ${pathname === item.href ? "bg-paper-2" : ""}`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a href={enquiryHref} {...(contactLive ? {} : { target: "_blank", rel: "noopener" })} className="btn btn-primary hidden sm:inline-flex !h-10 !px-5 !text-[14px]">
            Send an enquiry
          </a>
          <button
            className="lg:hidden grid size-10 place-items-center rounded-full hover:bg-paper-2"
            onClick={() => setMobile((v) => !v)}
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
          >
            <div className="relative h-3 w-5">
              <motion.span className="absolute left-0 h-[1.5px] w-5 bg-ink" animate={mobile ? { top: 5, rotate: 45 } : { top: 0, rotate: 0 }} transition={{ duration: 0.25, ease }} />
              <motion.span className="absolute left-0 h-[1.5px] w-5 bg-ink" animate={mobile ? { top: 5, rotate: -45 } : { top: 10, rotate: 0 }} transition={{ duration: 0.25, ease }} />
            </div>
          </button>
        </div>
      </div>

      {/* Mega menu: origin-aware dropdown (scales from the top, blur-in) */}
      <AnimatePresence>
        {mega && (
          <motion.div
            onMouseEnter={open}
            onMouseLeave={close}
            initial={{ opacity: 0, y: -8, scale: 0.985, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -4, filter: "blur(2px)", transition: { duration: 0.14 } }}
            transition={{ duration: 0.32, ease }}
            style={{ transformOrigin: "top center" }}
            className="absolute inset-x-0 top-full hidden lg:block border-b border-line bg-paper"
          >
            <div className="wrap grid grid-cols-12 gap-10 py-10">
              {(["Consultancy", "Trading"] as const).map((g, gi) => (
                <div key={g} className={gi === 0 ? "col-span-4" : "col-span-8"}>
                  <p className="eyebrow">{g}</p>
                  <ul className={`mt-4 grid gap-x-8 gap-y-1 ${gi === 1 ? "grid-cols-2" : ""}`}>
                    {services
                      .filter((s) => s.group === g)
                      .map((s, i) => (
                        <motion.li key={s.slug} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * (i + gi * 2), duration: 0.3, ease }}>
                          <Link href={`/services/${s.slug}`} className="group -mx-3 block rounded-xl px-3 py-3 transition-colors hover:bg-paper-2">
                            <span className="flex items-baseline gap-3">
                              <span className="text-[12px] tabular-nums text-muted">{s.no}</span>
                              <span className="text-[15px] font-medium group-hover:text-flare transition-colors">{s.name}</span>
                            </span>
                            <span className="mt-0.5 block pl-[30px] text-[13px] text-muted">{s.short}</span>
                          </Link>
                        </motion.li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu: panel reveal */}
      <AnimatePresence>
        {mobile && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0 }}
            animate={{ height: "calc(100dvh - var(--header-h))" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.4, ease }}
            className="lg:hidden overflow-auto bg-paper"
          >
            <ul className="wrap pt-6">
              {[...liveNav, { label: "Send an enquiry", href: enquiryHref }].map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.35, ease }}
                  className="border-b border-line"
                >
                  <Link href={item.href} className="block py-4 font-display text-[28px] font-medium tracking-tight">
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
