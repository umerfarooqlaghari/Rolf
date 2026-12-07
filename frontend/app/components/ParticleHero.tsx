"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Particle = { tx: number; ty: number; x: number; y: number; vx: number; vy: number; s: number; k: number; ph: number };
type Dust = { x: number; y: number; v: number; s: number; ph: number; a: number };

type Props = {
  /** Word the particles assemble into. */
  word?: string;
  /** Sampling step in px — lower means more (and finer-looking) particles. 2 is densest. */
  density?: number;
  children?: ReactNode;
};

/**
 * Full-bleed hero with a canvas particle field: thousands of sub-pixel particles
 * assemble into `word`, ripple like a sound wave, swirl away from the cursor and
 * burst on click. Pauses when scrolled out of view; static for reduced motion.
 */
export default function ParticleHero({ word = "As One", density = 2, children }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999 };
    let parts: Particle[] = [];
    let dust: Dust[] = [];
    let W = 0;
    let H = 0;
    let raf = 0;
    let alive = true;

    const shades = (base: string) => Array.from({ length: 8 }, (_, i) => `${base}${(0.4 + i * 0.085).toFixed(2)})`);
    const palette = [shades("rgba(236,238,250,"), shades("rgba(150,136,255,"), shades("rgba(255,104,70,")];

    const fontFamily = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--font-archivo").trim() || "sans-serif";

    const build = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      W = r.width;
      H = r.height;

      // Rasterise the word off-screen and sample its pixels as particle targets.
      const off = document.createElement("canvas");
      off.width = Math.ceil(W);
      off.height = Math.ceil(H);
      const o = off.getContext("2d");
      if (!o) return;
      o.fontStretch = "expanded";
      let fs = Math.min(W * 0.24, 330);
      o.font = `900 ${fs}px ${fontFamily()}`;
      const tw = o.measureText(word).width;
      if (tw > W * 0.9) {
        fs *= (W * 0.9) / tw;
        o.font = `900 ${fs}px ${fontFamily()}`;
      }
      o.fillStyle = "#fff";
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillText(word, W / 2, W < 760 ? H * 0.28 : H * 0.34);

      const data = o.getImageData(0, 0, off.width, off.height).data;
      const step = Math.max(2, Math.round(density));
      const pts: [number, number][] = [];
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          if (data[(y * off.width + x) * 4 + 3] > 140) {
            pts.push([x + (Math.random() - 0.5) * step, y + (Math.random() - 0.5) * step]);
          }
        }
      }

      const old = parts;
      parts = pts.map(([tx, ty], i) => ({
        tx,
        ty,
        x: old[i]?.x ?? Math.random() * W,
        y: old[i]?.y ?? Math.random() * H,
        vx: 0,
        vy: 0,
        s: 0.45 + Math.random() * 0.75,
        k: Math.random(),
        ph: Math.random() * Math.PI * 2,
      }));

      dust = Array.from({ length: Math.round((W * H) / 1800) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        v: 0.05 + Math.random() * 0.3,
        s: Math.random() * 0.8 + 0.2,
        ph: Math.random() * Math.PI * 2,
        a: Math.random() * 0.35 + 0.05,
      }));
    };

    const glow = (x: number, y: number, radius: number, color: string) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
      g.addColorStop(0, color);
      g.addColorStop(1, "rgba(7,7,11,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    };

    const frame = () => {
      const t = performance.now() / 1000;
      ctx.clearRect(0, 0, W, H);
      glow(W * 0.3, H * 0.3, W * 0.45, "rgba(139,124,255,0.09)");
      glow(W * 0.72, H * 0.42, W * 0.4, "rgba(255,90,54,0.07)");

      for (const d of dust) {
        if (!reduce) {
          d.y -= d.v;
          d.x += Math.sin(t * 0.6 + d.ph) * 0.12;
          if (d.y < 0) {
            d.y = H;
            d.x = Math.random() * W;
          }
        }
        ctx.fillStyle = `rgba(220,222,255,${d.a * (0.6 + 0.4 * Math.sin(t * 1.7 + d.ph))})`;
        ctx.fillRect(d.x, d.y, d.s, d.s);
      }

      const R = 130;
      for (const p of parts) {
        if (reduce) {
          p.x = p.tx;
          p.y = p.ty;
        } else {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const f = ((R - d) / R) * 5;
            // push away and swirl
            p.vx += (dx / d) * f + (dy / d) * f * 0.6;
            p.vy += (dy / d) * f - (dx / d) * f * 0.6;
          }
          const wave = Math.sin(p.tx * 0.018 - t * 3.2) * 1.6;
          p.vx += (p.tx - p.x) * 0.05;
          p.vy += (p.ty + wave - p.y) * 0.05;
          p.vx *= 0.82;
          p.vy *= 0.82;
          p.x += p.vx;
          p.y += p.vy;
        }
        const speed = Math.min(1, Math.abs(p.vx) + Math.abs(p.vy));
        const shade = (3.5 + 3.49 * Math.sin(t * 2.4 + p.ph)) | 0;
        ctx.fillStyle = palette[speed > 0.5 || p.k < 0.08 ? 2 : p.k < 0.22 ? 1 : 0][shade];
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf && alive) raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a,button")) return;
      const r = canvas.getBoundingClientRect();
      const cx = e.clientX - r.left;
      const cy = e.clientY - r.top;
      for (const p of parts) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const d = Math.hypot(dx, dy) || 1;
        const f = 2400 / (d + 60);
        p.vx += (dx / d) * f;
        p.vy += (dy / d) * f;
      }
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 150);
    };

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    section.addEventListener("click", onClick);
    window.addEventListener("resize", onResize);

    document.fonts.ready.then(() => {
      if (!alive) return;
      build();
      io.observe(section);
    });

    return () => {
      alive = false;
      stop();
      io.disconnect();
      window.clearTimeout(resizeTimer);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      section.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
    };
  }, [word, density]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative h-[900px] max-h-[1000px] min-h-svh cursor-crosshair overflow-hidden"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block h-full w-full" />
      <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-violet/10" />
      {children}
    </section>
  );
}
