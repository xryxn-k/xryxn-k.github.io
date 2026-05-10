"use client";

import * as React from "react";
import { portfolio } from "@/content/portfolio";
import { SectionShell } from "@/components/sections/section-shell";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";

export function ContactSection() {
  const [status, setStatus] = React.useState<"idle" | "sent">("idle");

  return (
    <SectionShell
      id="contact"
      eyebrow="Get In Touch"
      title="Let's build the next big thing."
      description="Whether you have a vision to bring to life, a team looking for a dedicated builder, or just want to talk about AI and web tech—my inbox is always open."
      className="text-center"
    >
      <div className="mx-auto max-w-4xl grid gap-8 lg:grid-cols-5">
        {/* Availability (Spans 2 columns) */}
        <div className="glass-card rounded-3xl p-8 lg:col-span-2 flex flex-col items-center justify-center text-center relative overflow-hidden">
          {/* Decorative background glow */}
          <div className="absolute -top-24 -left-24 h-48 w-48 rounded-full bg-[#ffcd00]/10 blur-3xl" />
          
          <div className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ffcd00]/20 bg-[#ffcd00]/10 px-4 py-1.5 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <p className="text-[11px] font-bold tracking-widest text-[#ffcd00] uppercase">Available for work</p>
          </div>

          <h3 className="text-2xl font-bold tracking-tight text-foreground/90">Drop a message</h3>
          <p className="mt-2 text-sm text-foreground/50 leading-relaxed max-w-[250px]">
            I typically respond within a few hours. Let's make something amazing together.
          </p>

          <div className="mt-8 w-full space-y-3">
            <a href={`mailto:${portfolio.person.email}`} className="group flex items-center justify-center gap-3 rounded-2xl border border-border/40 bg-background/40 p-4 transition-all duration-300 hover:border-[#ffcd00]/30 hover:bg-background/60">
              <span className="text-lg">✉️</span>
              <span className="text-sm font-medium text-foreground/80 group-hover:text-[#ffcd00] transition-colors">{portfolio.person.email}</span>
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4 w-full">
            <a
              href={portfolio.person.links.github}
              target="_blank"
              rel="noreferrer"
              className="group flex-1 inline-flex h-12 items-center justify-center gap-2.5 rounded-2xl border border-border/40 bg-background/40 px-5 text-sm font-semibold text-foreground/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ffcd00]/40 hover:text-[#ffcd00] hover:bg-background/80 hover:shadow-[0_0_16px_rgba(255,205,0,0.1)]"
            >
              <GitHubLogoIcon className="h-4 w-4 transition-transform group-hover:scale-110" />
              GitHub
            </a>
            <a
              href={portfolio.person.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex-1 inline-flex h-12 items-center justify-center gap-2.5 rounded-2xl border border-border/40 bg-background/40 px-5 text-sm font-semibold text-foreground/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ffcd00]/40 hover:text-[#ffcd00] hover:bg-background/80 hover:shadow-[0_0_16px_rgba(255,205,0,0.1)]"
            >
              <LinkedInLogoIcon className="h-4 w-4 transition-transform group-hover:scale-110" />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Quick message form (Spans 3 columns) */}
        <div className="glass-card rounded-3xl p-8 lg:col-span-3 text-left">
          <div className="mb-8">
            <h3 className="text-xl font-bold tracking-tight text-foreground/90">Send a quick draft</h3>
            <p className="mt-2 text-sm text-foreground/50">
              This will safely open your default mail client with a pre-formatted message.
            </p>
          </div>
          
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const name = String(fd.get("name") ?? "");
              const email = String(fd.get("email") ?? "");
              const message = String(fd.get("message") ?? "");
              const subject = encodeURIComponent(`Portfolio Inquiry — ${name || "New message"}`);
              const body = encodeURIComponent(`Hi Aryan,\n\nMy name is ${name}.\nEmail: ${email}\n\n${message}`);
              window.location.href = `mailto:${portfolio.person.email}?subject=${subject}&body=${body}`;
              setStatus("sent");
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-foreground/50 uppercase tracking-widest pl-1">Name</label>
                <input
                  name="name"
                  required
                  className="w-full h-12 rounded-2xl border border-border/40 bg-background/30 px-4 text-sm font-medium text-foreground/90 outline-none transition-all focus:border-[#ffcd00]/50 focus:bg-background/50 placeholder:text-foreground/30"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-foreground/50 uppercase tracking-widest pl-1">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full h-12 rounded-2xl border border-border/40 bg-background/30 px-4 text-sm font-medium text-foreground/90 outline-none transition-all focus:border-[#ffcd00]/50 focus:bg-background/50 placeholder:text-foreground/30"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-foreground/50 uppercase tracking-widest pl-1">Message</label>
              <textarea
                name="message"
                required
                rows={4}
                className="w-full rounded-2xl border border-border/40 bg-background/30 px-4 py-3 text-sm font-medium text-foreground/90 outline-none transition-all focus:border-[#ffcd00]/50 focus:bg-background/50 placeholder:text-foreground/30 resize-none"
                placeholder="Tell me about your project, team, or idea..."
              />
            </div>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                type="submit"
                className="w-full sm:w-auto group inline-flex h-12 items-center justify-center rounded-2xl bg-[#ffcd00] px-8 text-sm font-bold text-[#192230] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_24px_rgba(255,205,0,0.4)] hover:-translate-y-0.5"
              >
                {status === "sent" ? "✓ Draft Ready" : "Generate Email Draft"}
              </button>
              <p className="text-[11px] font-medium text-foreground/40 text-center sm:text-right">
                Press <kbd className="mx-1 rounded-md border border-border/40 bg-background/40 px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd> to explore more
              </p>
            </div>
          </form>
        </div>
      </div>
    </SectionShell>
  );
}
