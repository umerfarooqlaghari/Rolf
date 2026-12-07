"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";
import { genres } from "../content";

/** "The living jukebox": pick a genre, see the moment and room it suits. */
export default function GenrePicker({ intro }: { intro: ReactNode }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const g = genres[index];

  return (
    <div className="flex flex-wrap items-start gap-10 md:gap-16">
      <div className="min-w-0 flex-[1_1_420px]">
        {intro}
        <div role="group" aria-label="Choose a genre" className="flex flex-wrap gap-2.5">
          {genres.map((genre, i) => {
            const on = i === index;
            return (
              <button
                key={genre.name}
                type="button"
                aria-pressed={on}
                onClick={() => setIndex(i)}
                className={`relative min-h-11 cursor-pointer rounded-full border px-4 text-sm md:min-h-[46px] md:px-[22px] md:text-[15px] transition-colors duration-300 ${
                  on ? "border-coral font-bold text-ink" : "border-paper/20 font-semibold text-mist hover:border-coral hover:text-paper"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="genre-pill"
                    className="absolute inset-0 rounded-full bg-coral"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{genre.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative min-w-0 flex-[1_1_520px] overflow-hidden rounded-[22px] border border-coral/30 bg-panel p-6 sm:p-12 md:rounded-[28px]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={g.name}
            aria-hidden="true"
            className="accent pointer-events-none absolute -top-6 right-0 text-[140px] md:-top-10 md:text-[220px] leading-none text-coral/[0.07]"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5 }}
          >
            {String(index + 1).padStart(2, "0")}
          </motion.div>
        </AnimatePresence>

        <p className="text-xs font-bold uppercase tracking-[0.24em] text-dim">Now playing</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={g.name}
            initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
            transition={{ duration: 0.35 }}
            aria-live="polite"
          >
            <h3 className="accent mt-3.5 text-[48px] leading-none md:text-[64px] text-coral">{g.name}</h3>
            <p className="mt-4 max-w-[440px] text-lg leading-relaxed md:mt-5 md:text-[21px]">{g.moment}</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-10 md:gap-7">
          <div>
            <p className="mb-2.5 text-xs uppercase tracking-[0.2em] text-dim">Perfect for</p>
            <p className="text-base leading-relaxed text-[#dcdce8]">{g.venue}</p>
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-dim">Room energy</p>
            <div className="flex h-11 items-end gap-1.5" aria-label={`Energy ${g.energy} of 10`} role="img">
              {Array.from({ length: 10 }, (_, k) => (
                <motion.div
                  key={k}
                  className="flex-1 rounded-[3px]"
                  style={{ height: 12 + k * 3.2 }}
                  animate={{ backgroundColor: k < g.energy ? "#ff5a36" : "rgba(238,238,244,0.12)" }}
                  transition={{ duration: 0.3, delay: reduce ? 0 : k * 0.035 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
