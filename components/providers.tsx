"use client";

import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "./toaster";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider 
        attribute="class" 
        defaultTheme="light" 
        enableSystem
        storageKey="camp-nou-theme"
      >
        {children}
        <Toaster />
      </ThemeProvider>
    </SessionProvider>
  );
}
