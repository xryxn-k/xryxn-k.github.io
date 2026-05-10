"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-20 sm:py-28", className)}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow ? (
            <div className="flex items-center gap-3">
              <div className="h-[1.5px] w-6 bg-[#ffcd00]" />
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#ffcd00]">
                {eyebrow}
              </p>
            </div>
          ) : null}
          <h2 className="mt-4 text-pretty text-2xl font-bold tracking-tight sm:text-4xl leading-tight">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 max-w-2xl text-pretty text-sm text-foreground/55 sm:text-base leading-relaxed">
              {description}
            </p>
          ) : null}
        </motion.div>

        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
