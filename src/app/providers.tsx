"use client"

import { QueryClientProvider } from "@tanstack/react-query"
import { ThemeProvider } from "next-themes"
import { usePathname } from "next/navigation"

import { Toaster } from "@/components/ui/sonner"
import { urlPaths } from "@/constants/urlPaths"
import { queryClient } from "@/lib/query-client"

function AppThemeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const forceLight =
    pathname === urlPaths.login || pathname?.startsWith(`${urlPaths.admin}/`) || pathname === urlPaths.admin

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      storageKey="vcb-store-theme"
      forcedTheme={forceLight ? "light" : undefined}
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  )
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppThemeProvider>
      <QueryClientProvider client={queryClient}>
        {children}
        <Toaster />
      </QueryClientProvider>
    </AppThemeProvider>
  )
}
