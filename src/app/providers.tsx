"use client";

import * as React from "react";
import { ThemeProvider } from "next-themes";
import { LenisProvider } from "@/components/site/lenis-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <LenisProvider>{children}</LenisProvider>
    </ThemeProvider>
  );
}

