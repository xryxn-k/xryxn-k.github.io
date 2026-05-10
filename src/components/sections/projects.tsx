"use client";

import * as React from "react";
import { portfolio } from "@/content/portfolio";
import { SectionShell } from "@/components/sections/section-shell";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { motion } from "framer-motion";

const badgeColors: Record<string, string> = {
  Featured: "border-[#ffcd00]/20 bg-[#ffcd00]/[0.06] text-[#ffcd00]",
  Hackathon: "border-amber-500/20 bg-amber-500/[0.06] text-amber-400",
  "In Progress": "border-blue-400/20 bg-blue-400/[0.06] text-blue-400",
  AI: "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-400",
  Impact: "border-rose-400/20 bg-rose-400/[0.06] text-rose-400",
  Healthcare: "border-pink-400/20 bg-pink-400/[0.06] text-pink-400",
};

export function ProjectsSection() {
  return (
    <SectionShell
      id="projects"
      eyebrow="Projects"
      title="Selected work — built for real users."
      description="From hackathon prototypes to AI-driven concepts, every project prioritizes clarity, responsiveness, and end‑to‑end product thinking."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {portfolio.projects.map((p, i) => (
          <Dialog key={p.title}>
            <DialogTrigger asChild>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group text-left glass-card rounded-2xl p-6"
              >
                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.badges.map((b) => (
                    <span
                      key={b}
                      className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${badgeColors[b] ?? "border-border/60 bg-background/50 text-foreground/60"}`}
                    >
                      {b}
                    </span>
                  ))}
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-base font-bold tracking-tight group-hover:text-[#ffcd00] transition-colors">{p.title}</p>
                    <p className="mt-2 text-sm text-foreground/55 leading-relaxed">{p.summary}</p>
                  </div>
                  <p className="shrink-0 text-[11px] font-medium text-foreground/40">{p.period}</p>
                </div>

                {/* Tech pills */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border/40 bg-background/30 px-2.5 py-1 text-[10px] font-medium text-foreground/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2 text-[11px] font-medium text-[#ffcd00]/60 group-hover:text-[#ffcd00] transition-colors">
                  <span>View details</span>
                  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </div>
              </motion.button>
            </DialogTrigger>

            <DialogContent>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#ffcd00] mb-2">{p.period}</p>
                <DialogTitle>
                  {p.title}
                </DialogTitle>
                <DialogDescription className="mt-3">
                  {p.summary}
                </DialogDescription>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border/40 bg-background/30 p-5">
                  <p className="text-[11px] font-bold text-[#ffcd00] uppercase tracking-wider">Highlights</p>
                  <ul className="mt-3 list-none space-y-2 text-sm text-foreground/60">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#ffcd00]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-border/40 bg-background/30 p-5">
                  <p className="text-[11px] font-bold text-[#ffcd00] uppercase tracking-wider">
                    Tech Stack
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#ffcd00]/10 bg-[#ffcd00]/[0.04] px-3 py-1.5 text-[11px] font-medium text-foreground/65"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </SectionShell>
  );
}
