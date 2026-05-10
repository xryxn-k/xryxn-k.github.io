import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { SiteChrome } from "@/components/site/site-chrome";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Aryan Kumar — Developer • AI Enthusiast",
    template: "%s — Aryan Kumar",
  },
  description:
    "Personal portfolio of Aryan Kumar — B.Tech CSE student building impactful web + AI projects with a futuristic, premium UX.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  applicationName: "Aryan Kumar Portfolio",
  authors: [{ name: "Aryan Kumar" }],
  creator: "Aryan Kumar",
  openGraph: {
    title: "Aryan Kumar — Developer • AI Enthusiast",
    description:
      "Projects, skills, achievements, and leadership — crafted with modern UI/UX and smooth interactions.",
    type: "website",
    siteName: "Aryan Kumar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aryan Kumar — Developer • AI Enthusiast",
    description:
      "Projects, skills, achievements, and leadership — crafted with modern UI/UX and smooth interactions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <ScrollProgress />
          <SiteChrome>{children}</SiteChrome>
        </Providers>
      </body>
    </html>
  );
}
