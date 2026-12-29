import { Cormorant_Garamond } from "next/font/google"

import { StorefrontNavigation } from "@/components/storefront/StorefrontNavigation"
import { cn } from "@/lib/utils"

const display = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
})

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div
      className={cn(
        display.variable,
        "flex min-h-screen flex-col bg-background font-sans text-foreground antialiased"
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-background focus:px-4 focus:py-2 focus:text-foreground"
      >
        Chuyển tới nội dung chính
      </a>
      <StorefrontNavigation />
      <main id="main" className="flex-1">
        {children}
      </main>
    </div>
  )
}