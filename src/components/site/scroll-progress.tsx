"use client";

import * as React from "react";

export function ScrollProgress() {
  const [p, setP] = React.useState(0);

  React.useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = Math.max(1, el.scrollHeight - el.clientHeight);
      setP((el.scrollTop / max) * 100);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed left-0 top-0 z-50 h-[2px] w-full bg-transparent">
      <div
        className="h-full origin-left bg-gradient-to-r from-yellow-500 via-[#ffcd00] to-amber-400"
        style={{ transform: `scaleX(${p / 100})` }}
      />
    </div>
  );
}

