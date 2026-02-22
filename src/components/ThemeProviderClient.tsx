"use client";

import { ThemeProvider } from "@/lib/theme";

export default function ThemeProviderClient({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
