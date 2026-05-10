"use client";

import * as React from "react";
import { portfolio } from "@/content/portfolio";
import { SectionShell } from "@/components/sections/section-shell";
import { motion } from "framer-motion";

export function TimelineSection() {
  const items = [
    ...portfolio.certifications.map((c) => ({
      type: "Certification" as const,
      title: c.title,
      meta: c.meta,
      description: c.summary,
      icon: "📜",
    })),
    ...portfolio.leadership.map((l) => ({
      type: "Leadership" as const,
      title: l.title,
      meta: "",
      description: l.summary,
      icon: "👑",
    })),
  ];

  return (
    <SectionShell
      id="timeline"
      eyebrow="Timeline"
      title="Leadership & training that shaped how I build."
      description="High-agency environments — hackathons, events, and fast learning cycles — are where I thrive."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Highlights */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#ffcd00]" />
            <h3 className="text-sm font-bold tracking-tight">Key Milestones</h3>
          </div>
          <div className="mt-5 space-y-4">
            {items.map((it, i) => (
              <motion.div
                key={`${it.type}-${it.title}`}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-xl border border-border/40 bg-background/20 p-4 transition-colors hover:border-[#ffcd00]/15"
              >
                {/* Yellow left accent line */}
                <div className="absolute left-0 top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-[#ffcd00]/40 to-transparent" />
                <div className="pl-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#ffcd00]/70">
                        <span>{it.icon}</span>
                        {it.type}
                      </p>
                      <p className="mt-1.5 font-semibold text-sm">{it.title}</p>
                    </div>
                    {it.meta ? (
                      <p className="shrink-0 text-[11px] text-foreground/40 font-medium">{it.meta}</p>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm text-foreground/55 leading-relaxed">{it.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#ffcd00]" />
            <h3 className="text-sm font-bold tracking-tight">Achievements & Competitions</h3>
          </div>
          <div className="mt-5 space-y-3">
            {portfolio.achievements.map((a, i) => (
              <motion.div
                key={a}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3, scale: 1.01 }}
                className="flex items-start gap-3 rounded-xl border border-border/40 bg-background/20 p-4 transition-colors hover:border-[#ffcd00]/15"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ffcd00]" />
                <p className="text-sm text-foreground/60 leading-relaxed">{a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
