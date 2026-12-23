"use client";

import { useEffect, useRef } from "react";

const LINK = 150; // px: closer points are joined by a line
const SPEED = 14; // px per second

type Point = { x: number; y: number; vx: number; vy: number };

/** The drifting network behind the page. It stands still for people who prefer less motion. */
export function Network() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, raf = 0, last = 0;
    let points: Point[] = [];

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const near: number[][] = points.map(() => []);
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i], b = points[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > LINK) continue;
          // Three points that are all close to each other make a filled triangle.
          for (const k of near[i]) {
            const c = points[k];
            if (Math.hypot(b.x - c.x, b.y - c.y) > LINK) continue;
            ctx.fillStyle = "rgb(56 100 180 / .07)";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.lineTo(c.x, c.y);
            ctx.fill();
          }
          near[i].push(j);
          ctx.strokeStyle = `rgb(72 140 255 / ${(0.42 * (1 - d / LINK)).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      ctx.fillStyle = "rgb(96 165 250 / .75)";
      for (const p of points) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      for (const p of points) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < 0 || p.x > w) p.vx = Math.abs(p.vx) * (p.x < 0 ? 1 : -1);
        if (p.y < 0 || p.y > h) p.vy = Math.abs(p.vy) * (p.y < 0 ? 1 : -1);
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    const run = () => {
      cancelAnimationFrame(raf);
      if (still.matches) return draw();
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const size = new ResizeObserver(() => {
      const [oldW, oldH] = [w, h];
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(80, (w * h) / 15000));
      if (points.length !== count) {
        points = Array.from({ length: count }, () => {
          const angle = Math.random() * Math.PI * 2;
          const v = SPEED * (0.4 + Math.random() * 0.6);
          return { x: Math.random() * w, y: Math.random() * h, vx: Math.cos(angle) * v, vy: Math.sin(angle) * v };
        });
      } else {
        for (const p of points) {
          p.x *= w / oldW;
          p.y *= h / oldH;
        }
      }
      run();
    });
    size.observe(canvas);
    still.addEventListener("change", run);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      still.removeEventListener("change", run);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
