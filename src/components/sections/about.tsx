"use client";

import * as React from "react";
import { portfolio } from "@/content/portfolio";
import { SectionShell } from "@/components/sections/section-shell";
import { motion } from "framer-motion";

export function AboutSection() {
  const stats = [
    { label: "Hackathons", value: "4+", icon: "🏆" },
    { label: "Projects shipped", value: "10+", icon: "🚀" },
    { label: "Focus area", value: "Web + AI", icon: "⚡" },
    { label: "Based in", value: "Ghaziabad", icon: "📍" },
  ];

  return (
    <SectionShell
      id="about"
      eyebrow="About"
      title="Builder mindset. Product taste. Relentless curiosity."
      description="I care about clear UX, strong engineering fundamentals, and shipping work that feels premium. Currently leveling up in full‑stack development and deeper ML workflows."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Education Card */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#ffcd00]" />
            <h3 className="text-sm font-bold tracking-tight">Education Timeline</h3>
          </div>
          <div className="mt-5 space-y-4">
            {portfolio.education.map((e) => (
              <div key={`${e.title}-${e.meta}`} className="rounded-xl border border-border/40 bg-background/20 p-4 transition-colors hover:border-[#ffcd00]/15">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-sm">{e.title}</p>
                    <p className="mt-1 text-sm text-foreground/60">{e.subtitle}</p>
                  </div>
                  <p className="shrink-0 rounded-full bg-[#ffcd00]/8 px-2.5 py-1 text-[11px] font-medium text-[#ffcd00]">{e.meta}</p>
                </div>
                {"highlight" in e && e.highlight ? (
                  <p className="mt-2.5 text-xs text-foreground/45 border-l-2 border-[#ffcd00]/20 pl-3">{e.highlight}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {/* Snapshot Card */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#ffcd00]" />
            <h3 className="text-sm font-bold tracking-tight">At a Glance</h3>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <motion.div
                key={s.label}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="rounded-xl border border-border/40 bg-background/20 p-4 transition-colors hover:border-[#ffcd00]/15"
              >
                <p className="text-lg">{s.icon}</p>
                <p className="mt-2 text-xl font-bold text-gradient-yellow">{s.value}</p>
                <p className="mt-1 text-[11px] font-medium text-foreground/45 uppercase tracking-wider">{s.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-border/40 bg-background/20 p-4">
            <p className="text-sm text-foreground/60 leading-relaxed">
              Currently: sharpening <span className="text-[#ffcd00] font-medium">React</span> patterns, building web versions of desktop tools, and exploring computer vision ideas like{" "}
              <span className="text-[#ffcd00] font-medium">Netra</span>.
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
