"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { portfolio } from "@/content/portfolio";

type Action = { label: string; run: () => void };

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  const openPalette = React.useCallback(() => setOpen(true), []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toLowerCase().includes("mac");
      const k = e.key.toLowerCase() === "k";
      const mod = isMac ? e.metaKey : e.ctrlKey;
      if (mod && k) {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };

    const onEvent = () => openPalette();
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onEvent as EventListener);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onEvent as EventListener);
    };
  }, [openPalette]);

  const actions: Action[] = [
    { label: "Scroll: Top", run: () => document.getElementById("top")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Scroll: About", run: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Scroll: Skills", run: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Scroll: Projects", run: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Scroll: Timeline", run: () => document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Scroll: Contact", run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Open: GitHub", run: () => window.open(portfolio.person.links.github, "_blank", "noreferrer") },
    { label: "Open: LinkedIn", run: () => window.open(portfolio.person.links.linkedin, "_blank", "noreferrer") },
    { label: "Email: Compose", run: () => (window.location.href = `mailto:${portfolio.person.email}`) },
    { label: "Route: Home", run: () => router.push("/") },
    { label: "Open: Resume", run: () => window.open("https://limewire.com/d/LfhSO#oeA4rSu0tY", "_blank", "noreferrer") },
  ];

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-20 sm:pt-28">
      <button
        aria-label="Close command palette"
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#ffcd00]/15 bg-background/80 shadow-2xl backdrop-blur">
        <Command
          loop
          className="flex w-full flex-col overflow-hidden"
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        >
          <div className="border-b border-border/60 px-4 py-3">
            <Command.Input
              autoFocus
              placeholder="Type a command…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-foreground/50"
            />
          </div>
          <Command.List className="max-h-[320px] overflow-y-auto overflow-x-hidden p-2 overscroll-contain">
            <Command.Empty className="px-3 py-6 text-center text-sm text-foreground/60">
              No results.
            </Command.Empty>
            <Command.Group heading="Navigate" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-foreground/60">
              {actions.map((a) => (
                <Command.Item
                  key={a.label}
                  value={a.label}
                  onSelect={() => {
                    setOpen(false);
                    a.run();
                  }}
                  className="flex cursor-pointer select-none items-center rounded-xl px-3 py-2 text-sm text-foreground/80 outline-none transition-colors data-[selected=true]:bg-[#ffcd00]/10 data-[selected=true]:text-[#ffcd00]"
                >
                  {a.label}
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}

