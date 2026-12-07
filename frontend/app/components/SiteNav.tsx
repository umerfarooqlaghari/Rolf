"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";

const links = [
  { href: "#sound", label: "Sound" },
  { href: "#venues", label: "Venues" },
  { href: "#watch", label: "Watch" },
  { href: "#story", label: "Story" },
  { href: "#book", label: "Book" },
];

const ease = [0.2, 0.7, 0.1, 1] as const;

/** Fixed header: inline links on desktop, hamburger + full-screen menu on mobile. */
export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 140], ["rgba(7,7,11,0)", "rgba(7,7,11,0.82)"]);
  const borderColor = useTransform(scrollY, [0, 140], ["rgba(139,124,255,0)", "rgba(139,124,255,0.18)"]);

  // Lock page scroll and listen for Escape while the menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <motion.header style={{ backgroundColor, borderColor }} className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-5 px-5 py-4 sm:px-8 md:py-5">
          <a href="#top" onClick={() => setOpen(false)} className="relative z-10 flex items-baseline gap-2 text-paper">
            <span className="display text-lg font-black tracking-[0.02em] [font-stretch:125%] md:text-[22px]">PLATINUM</span>
            <span className="accent text-[22px] text-coral md:text-[26px]">Asone</span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-8 text-[13px] font-semibold uppercase tracking-[0.16em] md:flex">
            {links.slice(0, 4).map((l) => (
              <a key={l.href} href={l.href} className="text-mist transition-colors hover:text-paper">
                {l.label}
              </a>
            ))}
            <a href="#book" className="rounded-full bg-coral px-[22px] py-3.5 text-ink transition-colors hover:bg-coral-soft">
              Check a date
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border border-paper/20 md:hidden"
          >
            <span className="relative block h-3 w-5">
              <motion.span
                className="absolute left-0 top-0 h-[1.5px] w-5 rounded bg-paper"
                animate={open ? { y: 5.25, rotate: 45 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.3, ease }}
              />
              <motion.span
                className="absolute bottom-0 left-0 h-[1.5px] w-5 rounded bg-paper"
                animate={open ? { y: -5.25, rotate: -45 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.3, ease }}
              />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink/95 px-6 pb-10 pt-28 backdrop-blur-xl md:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, clipPath: "circle(150% at 92% 6%)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.55, ease }}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between border-b border-paper/10 py-5 text-paper"
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12 + i * 0.06, ease }}
                >
                  <span className="display text-[34px] leading-none">{l.label}</span>
                  <span className="accent text-lg text-coral">0{i + 1}</span>
                </motion.a>
              ))}
            </nav>
            <motion.a
              href="#book"
              onClick={() => setOpen(false)}
              className="mt-auto flex min-h-14 items-center justify-center rounded-full bg-coral text-base font-bold text-ink"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease }}
            >
              Check a date
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
