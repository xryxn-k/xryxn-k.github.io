"use client";

import * as React from "react";
import { CommandPalette } from "@/components/site/command-palette";
import { Cursor } from "@/components/site/ui-cursor";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Cursor />
      <Navbar />
      <CommandPalette />
      <div className="flex-1">{children}</div>
      <Footer />
    </>
  );
}

