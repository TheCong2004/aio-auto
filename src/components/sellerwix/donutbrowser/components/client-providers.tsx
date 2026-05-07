"use client";

import { useEffect } from "react";
import { I18nProvider } from "./i18n-provider";
import { CustomThemeProvider } from "./theme-provider";
import { Toaster } from "./ui/sonner";
import { TooltipProvider } from "./ui/tooltip";
import { WindowDragArea } from "./window-drag-area";
import { setupLogging } from "@/lib/donutbrowser/logger";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void setupLogging();
  }, []);

  return (
    <I18nProvider>
      <CustomThemeProvider>
        <WindowDragArea />
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
      </CustomThemeProvider>
    </I18nProvider>
  );
}
