"use client"

import {
  ChevronsUpDown,
  ExternalLink,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  PanelTop,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { siteConfig } from "@/constants/site"
import { urlPaths } from "@/constants/urlPaths"
import { resetSession } from "@/lib/reset-session"
import { cn } from "@/lib/utils"
import { useAdminUiStore } from "@/stores/admin-ui-store"
import { useAuthStore } from "@/stores/auth-store"

const NAV_GROUPS = [
  {
    label: "Chung",
    items: [
      { href: urlPaths.admin, label: "Tổng quan", icon: LayoutDashboard },
    ],
  },
  {
    label: "Sản phẩm",
    items: [
      { href: urlPaths.adminProducts, label: "Tất cả sản phẩm", icon: Package },
      { href: urlPaths.adminCategories, label: "Danh mục", icon: FolderTree },
    ],
  },
  {
    label: "Giao diện cửa hàng",
    items: [{ href: urlPaths.adminMenu, label: "Menu", icon: PanelTop }],
  },
] as const

const ITEM_CLASS =
  "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"

async function logout() {
  await resetSession({ revokeServer: true })
  window.location.assign(urlPaths.login)
}

function UserMenu({ collapsed }: { collapsed: boolean }) {
  const user = useAuthStore((state) => state.user)
  if (!user) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          ITEM_CLASS,
          "w-full px-2 text-left hover:bg-foreground/5",
          collapsed && "justify-center px-0"
        )}
      >
        <Avatar>
          <AvatarFallback>
            {user.fullName.trim().charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <span className={cn("min-w-0 flex-1", collapsed && "sr-only")}>
          <span className="block truncate font-medium">{user.fullName}</span>
          <span className="block truncate text-xs text-muted-foreground">
            {user.email}
          </span>
        </span>
        <ChevronsUpDown
          className={cn(
            "size-4 shrink-0 text-muted-foreground",
            collapsed && "hidden"
          )}
          aria-hidden
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" className="min-w-40">
        <DropdownMenuItem onSelect={() => void logout()}>
          <LogOut aria-hidden /> Đăng xuất
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

interface SidebarContentProps {
  collapsed?: boolean
  /** Desktop only: shows the collapse button. */
  onToggle?: () => void
  onNavigate?: () => void
}

function SidebarContent({
  collapsed = false,
  onToggle,
  onNavigate,
}: SidebarContentProps) {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div
        className={cn(
          "flex h-16 shrink-0 items-center gap-2",
          collapsed ? "justify-center" : "pr-3 pl-5"
        )}
      >
        {collapsed ? null : (
          <>
            <Link
              href={urlPaths.admin}
              onClick={onNavigate}
              className="text-base font-semibold tracking-[0.18em]"
            >
              {siteConfig.name}
            </Link>
            <span className="rounded border border-sidebar-border px-1.5 py-0.5 text-xs text-muted-foreground">
              Quản trị
            </span>
          </>
        )}
        {onToggle ? (
          <Button
            variant="ghost"
            size="icon"
            className={cn(!collapsed && "ml-auto")}
            aria-label={collapsed ? "Mở rộng sidebar" : "Thu gọn sidebar"}
            aria-expanded={!collapsed}
            onClick={onToggle}
          >
            {collapsed ? (
              <PanelLeftOpen aria-hidden />
            ) : (
              <PanelLeftClose aria-hidden />
            )}
          </Button>
        ) : null}
      </div>

      <nav
        className="flex-1 space-y-6 overflow-y-auto px-3 py-4"
        aria-label="Quản trị"
      >
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p
              className={cn(
                "px-3 pb-2 text-xs font-medium text-muted-foreground",
                collapsed && "sr-only"
              )}
            >
              {group.label}
            </p>
            <ul className="space-y-1">
              {group.items.map(({ href, label, icon: Icon }) => {
                const active = pathname === href
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      title={collapsed ? label : undefined}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        ITEM_CLASS,
                        collapsed && "justify-center px-0",
                        active
                          ? "bg-sidebar-primary font-medium text-sidebar-primary-foreground"
                          : "hover:bg-foreground/5"
                      )}
                    >
                      <Icon className="size-4 shrink-0" aria-hidden />
                      <span className={cn(collapsed && "sr-only")}>
                        {label}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="space-y-1 border-t border-sidebar-border p-3">
        <a
          href={urlPaths.home}
          target="_blank"
          rel="noopener"
          title={collapsed ? "Xem cửa hàng" : undefined}
          className={cn(
            ITEM_CLASS,
            "hover:bg-foreground/5",
            collapsed && "justify-center px-0"
          )}
        >
          <ExternalLink className="size-4 shrink-0" aria-hidden />
          <span className={cn(collapsed && "sr-only")}>Xem cửa hàng</span>
        </a>
        <UserMenu collapsed={collapsed} />
      </div>
    </div>
  )
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const { sidebarCollapsed, toggleSidebar } = useAdminUiStore()

  return (
    <div
      className={cn(
        "min-h-screen bg-muted/50 transition-[padding] motion-reduce:transition-none",
        sidebarCollapsed ? "lg:pl-16" : "lg:pl-64"
      )}
    >
      <aside
        className={cn(
          "fixed inset-y-0 left-0 hidden overflow-hidden border-r border-sidebar-border transition-[width] motion-reduce:transition-none lg:block",
          sidebarCollapsed ? "w-16" : "w-64"
        )}
      >
        <SidebarContent collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      </aside>

      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background px-4 lg:hidden">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label="Mở menu quản trị"
            >
              <Menu aria-hidden />
            </Button>
          </DialogTrigger>
          <DialogContent
            closeOnOutsideClick
            className="inset-y-0 left-0 block h-dvh max-h-none w-72 translate-x-0 translate-y-0 rounded-none p-0 data-open:zoom-in-100 data-closed:zoom-out-100"
          >
            <DialogTitle className="sr-only">Menu quản trị</DialogTitle>
            <DialogDescription className="sr-only">
              Chuyển giữa các trang quản trị
            </DialogDescription>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </DialogContent>
        </Dialog>
        <span className="font-semibold tracking-[0.18em]">
          {siteConfig.name}
        </span>
      </header>

      <main className="px-4 pb-12 lg:px-8">{children}</main>
    </div>
  )
}
