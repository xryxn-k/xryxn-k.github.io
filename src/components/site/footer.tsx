"use client";

import * as React from "react";
import { portfolio } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background/30">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-tight">{portfolio.person.name}</p>
            <p className="mt-1 text-xs text-foreground/60">
              Built with Next.js, TypeScript, Tailwind, Motion, GSAP — optimized for polish.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs text-foreground/70">
            <a
              className="hover:text-foreground transition-colors"
              href={portfolio.person.links.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="hover:text-foreground transition-colors"
              href={portfolio.person.links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="hover:text-foreground transition-colors"
              href={`mailto:${portfolio.person.email}`}
            >
              Email
            </a>
          </div>
        </div>
        <p className="mt-8 text-[11px] text-foreground/50">
          © {new Date().getFullYear()} {portfolio.person.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

