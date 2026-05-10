"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

const items = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 140], [0, -4]);
  const bgOpacity = useTransform(scrollY, [0, 140], [0.3, 0.85]);

  const onNav = (href: string) => (e: React.MouseEvent) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", href);
  };

  return (
    <motion.header
      style={{ y }}
      className="sticky top-0 z-40 border-b border-[#ffcd00]/[0.06] bg-background/50 backdrop-blur-xl supports-[backdrop-filter]:bg-background/40"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-sm font-bold tracking-tight"
          aria-label="Go to home"
        >
          <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-[#ffcd00]/15 bg-[#ffcd00]/[0.05]">
            <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#ffcd00]/25 to-transparent opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-100" />
            <span className="relative text-xs font-black text-[#ffcd00]">AK</span>
          </span>
          <span className="hidden sm:inline text-foreground/80 group-hover:text-foreground transition-colors">Aryan Kumar</span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-0.5">
          {items.map((it) => (
            <a
              key={it.href}
              href={it.href}
              onClick={onNav(it.href)}
              className={cn(
                "relative rounded-full px-3.5 py-2 text-xs font-semibold text-foreground/50 transition-colors hover:text-foreground/90",
                pathname === "/" && it.href === "#top" ? "text-[#ffcd00]" : ""
              )}
            >
              {it.label}
            </a>
          ))}
          <a
            href="https://limewire.com/d/LfhSO#oeA4rSu0tY"
            target="_blank"
            rel="noreferrer"
            className="rounded-full px-3.5 py-2 text-xs font-semibold text-foreground/50 transition-colors hover:text-foreground/90"
          >
            Resume
          </a>
        </nav>

        {/* Command button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-border/40 bg-background/40 px-3.5 text-xs font-medium text-foreground/50 backdrop-blur transition-all duration-300 hover:border-[#ffcd00]/20 hover:text-foreground/70"
          >
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded-md border border-border/40 bg-background/30 px-1.5 py-0.5 text-[10px] font-mono text-foreground/40">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
