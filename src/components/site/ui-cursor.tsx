"use client";

import * as React from "react";

export function Cursor() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const raf = React.useRef<number | null>(null);
  const target = React.useRef({ x: 0, y: 0 });
  const pos = React.useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const isFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) return;

    const onMove = (e: PointerEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };

    const tick = () => {
      const t = target.current;
      const p = pos.current;
      p.x += (t.x - p.x) * 0.18;
      p.y += (t.y - p.y) * 0.18;
      el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block">
      <div
        ref={ref}
        className="-translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <div className="relative">
          <div className="h-4 w-4 rounded-full bg-white/70 mix-blend-difference" />
          <div className="absolute -inset-6 rounded-full bg-[#ffcd00]/10 blur-xl" />
        </div>
      </div>
    </div>
  );
}

