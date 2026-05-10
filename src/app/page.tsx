import { portfolio } from "@/content/portfolio";
import { AboutSection } from "@/components/sections/about";
import { SkillsSection } from "@/components/sections/skills";
import { ProjectsSection } from "@/components/sections/projects";
import { TimelineSection } from "@/components/sections/timeline";
import { ContactSection } from "@/components/sections/contact";
import { Particles } from "@/components/fx/particles";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-1px)]">
      {/* ═══ Hero ═══ */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {/* Base Gradients */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(25,34,48,0.55),rgba(25,34,48,1))] dark:block hidden" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.75),rgba(255,255,255,1))] dark:hidden" />
          <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_0%,rgba(255,205,0,0.16),transparent_55%),radial-gradient(900px_circle_at_90%_20%,rgba(255,183,0,0.10),transparent_55%),radial-gradient(800px_circle_at_50%_100%,rgba(61,71,78,0.20),transparent_55%)]" />

          {/* Animated Grid Layer */}
          <div className="absolute inset-0 h-[150%] w-full -translate-y-[50px] animate-grid bg-grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]" />
          
          <Particles />
        </div>

        <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-28 pb-20 sm:pt-36 sm:pb-24">
          {/* Location pill */}
          <p className="inline-flex items-center gap-2 rounded-full border border-[#ffcd00]/15 bg-[#ffcd00]/[0.04] px-4 py-1.5 text-xs font-medium tracking-wide text-foreground/60">
            {portfolio.person.location}
          </p>

          {/* Name with gradient */}
          <h1 className="mt-7 text-balance text-5xl font-bold tracking-tight sm:text-7xl leading-[1.1]">
            <span className="text-gradient-yellow">
              {portfolio.person.name}
            </span>
          </h1>

          {/* Headline */}
          <p className="mt-3 text-lg font-medium tracking-tight text-foreground/50 sm:text-xl">
            {portfolio.person.headline}
          </p>

          {/* Subheadline */}
          <p className="mt-5 max-w-2xl text-pretty text-base text-foreground/60 sm:text-lg leading-relaxed">
            {portfolio.person.subheadline}
          </p>

          {/* CTA Row */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`mailto:${portfolio.person.email}`}
              className="group inline-flex h-12 items-center justify-center rounded-full bg-[#ffcd00] px-6 text-sm font-semibold text-[#192230] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_28px_rgba(255,205,0,0.35)] hover:scale-[1.02]"
            >
              Get in touch
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href={portfolio.person.links.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-border/50 bg-background/40 px-6 text-sm font-medium backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/80 hover:border-[#ffcd00]/40 hover:text-[#ffcd00] hover:shadow-[0_0_16px_rgba(255,205,0,0.1)]"
            >
              <GitHubLogoIcon className="h-4 w-4 transition-transform group-hover:scale-110" />
              GitHub
            </a>
            <a
              href={portfolio.person.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-border/50 bg-background/40 px-6 text-sm font-medium backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/80 hover:border-[#ffcd00]/40 hover:text-[#ffcd00] hover:shadow-[0_0_16px_rgba(255,205,0,0.1)]"
            >
              <LinkedInLogoIcon className="h-4 w-4 transition-transform group-hover:scale-110" />
              LinkedIn
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="mt-16 hidden sm:flex items-center gap-3 text-foreground/30">
            <div className="h-10 w-[1.5px] rounded-full bg-gradient-to-b from-[#ffcd00]/40 to-transparent" />
            <span className="text-[11px] font-medium tracking-widest uppercase">Scroll to explore</span>
          </div>
        </div>
      </section>

      <div className="section-divider" />
      <AboutSection />
      <div className="section-divider" />
      <SkillsSection />
      <div className="section-divider" />
      <ProjectsSection />
      <div className="section-divider" />
      <TimelineSection />
      <div className="section-divider" />
      <ContactSection />
    </main>
  );
}
