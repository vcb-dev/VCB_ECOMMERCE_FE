"use client"

import Link from "next/link"
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react"
import { usePathname } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"

import { StoreThemeToggle } from "@/components/storefront/StoreThemeToggle"
import { MegaMenuPanel } from "@/features/navigation/components/MegaMenuPanel"
import { StoreUtilityBar } from "@/features/navigation/components/StoreUtilityBar"
import { NavLeafLinkItem } from "@/features/navigation/components/NavLeafLinkItem"
import type { LuxuryNavSnapshot, NavMegaItem } from "@/features/navigation/types/navigation"
import { siteConfig } from "@/constants/site"
import { urlPaths } from "@/constants/urlPaths"
import { cn } from "@/lib/utils"

interface LuxuryNavigationProps {
  nav: LuxuryNavSnapshot
  displayFontClass?: string
}

const MEGA_CLOSE_DELAY_MS = 200

export function LuxuryNavigation({
  nav,
  displayFontClass,
}: LuxuryNavigationProps) {
  const [activeMegaId, setActiveMegaId] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pathname = usePathname()
  const isHome = pathname === urlPaths.home

  const megaOpen = activeMegaId !== null
  const lightHeader = !isHome || isScrolled || megaOpen

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const openMega = useCallback(
    (id: string) => {
      clearCloseTimer()
      setActiveMegaId(id)
    },
    [clearCloseTimer]
  )

  const scheduleCloseMega = useCallback(() => {
    clearCloseTimer()
    closeTimerRef.current = setTimeout(() => {
      setActiveMegaId(null)
    }, MEGA_CLOSE_DELAY_MS)
  }, [clearCloseTimer])

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer])

  const megaItems = nav.items.filter(
    (item): item is NavMegaItem => item.kind === "mega"
  )

  return (
    <header
      className={cn(
        "top-0 z-50 w-full transition-colors duration-300",
        // Position must not depend on scroll, or the page jumps by the header height.
        isHome ? "fixed" : "sticky",
        lightHeader
          ? "bg-background text-foreground shadow-sm"
          : "bg-transparent text-white"
      )}
    >
      <StoreUtilityBar utility={nav.utility} tone="dark" />

      <div
        className="relative"
        onMouseLeave={scheduleCloseMega}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            scheduleCloseMega()
          }
        }}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-4 lg:px-10 lg:py-5">
          <div className="flex flex-1 items-center gap-3 lg:flex-none">
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-md lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span className="sr-only">Mở menu</span>
              {mobileOpen ? (
                <X className="size-5" aria-hidden />
              ) : (
                <Menu className="size-5" aria-hidden />
              )}
            </button>
            <Link
              href={urlPaths.home}
              className={cn(
                "text-xl font-medium tracking-[0.22em] uppercase lg:text-2xl",
                displayFontClass
              )}
            >
              {siteConfig.name}
            </Link>
          </div>

          <nav
            className="hidden flex-1 justify-center lg:flex"
            aria-label="Danh mục chính"
          >
            <ul className="flex flex-wrap items-center justify-center gap-6 xl:gap-10">
              {nav.items.map((item) => {
                const isActive =
                  item.kind === "mega" && item.id === activeMegaId

                if (item.kind === "link") {
                  return (
                    <li key={item.id}>
                      <NavLeafLinkItem
                        link={item.link}
                        className="text-[11px] font-medium tracking-[0.2em] uppercase transition-opacity hover:opacity-70"
                      />
                    </li>
                  )
                }

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      id={`nav-trigger-${item.id}`}
                      aria-expanded={isActive}
                      aria-controls={`nav-panel-${item.id}`}
                      className={cn(
                        "border-b-2 border-transparent pb-0.5 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors",
                        isActive && lightHeader && "border-foreground",
                        isActive && !lightHeader && "border-white"
                      )}
                      onMouseEnter={() => openMega(item.id)}
                      onFocus={() => openMega(item.id)}
                    >
                      {item.label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex flex-1 items-center justify-end gap-4 lg:flex-none lg:gap-6">
            <Link
              href={urlPaths.products}
              className="hidden items-center gap-2 text-[11px] tracking-[0.18em] uppercase sm:inline-flex"
            >
              <Search className="size-4" aria-hidden />
              Tìm kiếm
            </Link>
            <StoreThemeToggle
              className={cn(!lightHeader && "text-white")}
            />
            <Link href={urlPaths.login} className="hover:opacity-80">
              <span className="sr-only">Tài khoản</span>
              <User className="size-5" aria-hidden />
            </Link>
            <button type="button" className="hover:opacity-80">
              <span className="sr-only">Yêu thích</span>
              <Heart className="size-5" aria-hidden />
            </button>
            <Link href={urlPaths.products} className="hover:opacity-80">
              <span className="sr-only">Giỏ hàng</span>
              <ShoppingBag className="size-5" aria-hidden />
            </Link>
          </div>
        </div>

        <div
          className="hidden lg:block"
          onMouseEnter={clearCloseTimer}
        >
          {megaItems.map((item) => (
            <MegaMenuPanel
              key={item.id}
              panelId={`nav-panel-${item.id}`}
              labelledBy={`nav-trigger-${item.id}`}
              panel={item.panel}
              isOpen={activeMegaId === item.id}
            />
          ))}
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav-drawer"
          className="max-h-[70dvh] overflow-y-auto border-t border-border bg-background px-4 py-6 text-foreground lg:hidden"
          aria-label="Menu di động"
        >
          <ul className="space-y-4">
            {nav.items.map((item) =>
              item.kind === "link" ? (
                <li key={item.id}>
                  <NavLeafLinkItem
                    link={item.link}
                    className="text-sm font-medium tracking-wide uppercase"
                  />
                </li>
              ) : (
                <li key={item.id} className="space-y-3">
                  <p className="text-sm font-semibold tracking-wide uppercase">
                    {item.label}
                  </p>
                  <ul className="space-y-2 border-l border-border pl-4">
                    {item.panel.columns.flatMap((column, columnIndex) => {
                      if (column.kind === "groups") {
                        return column.groups.flatMap((group, groupIndex) =>
                          group.links.map((link, linkIndex) => (
                            <li key={`${columnIndex}-${groupIndex}-${linkIndex}`}>
                              <NavLeafLinkItem
                                link={link}
                                className="text-sm text-muted-foreground"
                              />
                            </li>
                          ))
                        )
                      }
                      if (column.kind === "links") {
                        return column.links.map((link, linkIndex) => (
                          <li key={`${columnIndex}-${linkIndex}`}>
                            <NavLeafLinkItem
                              link={link}
                              className="text-sm text-muted-foreground"
                            />
                          </li>
                        ))
                      }
                      return column.promos.map((promo, promoIndex) => (
                        <li key={`${columnIndex}-${promoIndex}`}>
                          <Link href={promo.href} className="text-sm text-muted-foreground">
                            {promo.title}
                          </Link>
                        </li>
                      ))
                    })}
                    {item.panel.footerLinks.map((link, linkIndex) => (
                      <li key={`footer-${linkIndex}`}>
                        <Link href={link.href} className="text-sm text-muted-foreground">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              )
            )}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}