"use client";

import * as React from "react";
import { portfolio } from "@/content/portfolio";
import { SectionShell } from "@/components/sections/section-shell";
import { motion } from "framer-motion";

function SkillPill({ name }: { name: string }) {
  return (
    <span className="rounded-full border border-[#ffcd00]/10 bg-[#ffcd00]/[0.04] px-3 py-1.5 text-[11px] font-medium text-foreground/65 transition-colors hover:border-[#ffcd00]/25 hover:text-[#ffcd00]">
      {name}
    </span>
  );
}

export function SkillsSection() {
  return (
    <SectionShell
      id="skills"
      eyebrow="Skills"
      title="A practical stack — tuned for building fast."
      description="Strongest in Python and fundamentals, steadily leveling up in modern web frameworks and ML tooling."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Core Skills */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#ffcd00]" />
            <h3 className="text-sm font-bold tracking-tight">Technical Proficiency</h3>
          </div>
          <div className="mt-6 space-y-6">
            {portfolio.skills.categories.map((cat) => (
              <div key={cat.key}>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wider">
                    {cat.label}
                  </p>
                  <p className="text-[11px] text-foreground/35 font-medium">
                    {cat.items.length} skills
                  </p>
                </div>
                <div className="mt-3 space-y-3">
                  {cat.items.map((it) => (
                    <div key={it.name} className="group">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-medium text-foreground/75">{it.name}</p>
                        <p className="text-[11px] font-semibold text-[#ffcd00]/70">
                          {it.level}%
                        </p>
                      </div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${it.level}%` }}
                          viewport={{ once: true, margin: "-120px" }}
                          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-[#ffb700] via-[#ffcd00] to-[#ffd557] shadow-[0_0_8px_rgba(255,205,0,0.3)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#ffcd00]" />
            <h3 className="text-sm font-bold tracking-tight">Soft Skills</h3>
          </div>
          <p className="mt-3 text-sm text-foreground/55 leading-relaxed">
            The &ldquo;glue&rdquo; skills that help teams ship — and the difference between good code and great products.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {portfolio.skills.soft.map((s) => (
              <SkillPill key={s} name={s} />
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-border/40 bg-background/20 p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[#ffcd00]">⚡</span>
              <p className="text-xs font-bold text-foreground/60 uppercase tracking-wider">Currently Learning</p>
            </div>
            <p className="text-sm text-foreground/55 leading-relaxed">
              React component architecture, production-grade UI polish, and advanced state management patterns.
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
