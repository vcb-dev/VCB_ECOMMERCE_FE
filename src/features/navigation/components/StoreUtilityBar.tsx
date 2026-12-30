import { Globe, MapPin, MessageCircle, ShoppingBag } from "lucide-react"
import Link from "next/link"

import type { NavUtilityBar } from "@/features/navigation/types/navigation"

interface StoreUtilityBarProps {
  utility: NavUtilityBar
  tone?: "dark" | "light"
}

export function StoreUtilityBar({
  utility,
  tone = "dark",
}: StoreUtilityBarProps) {
  const isDark = tone === "dark"

  return (
    <div
      className={
        isDark
          ? "bg-black text-[10px] tracking-[0.12em] text-white uppercase"
          : "border-b border-border bg-background text-[10px] tracking-[0.12em] text-muted-foreground uppercase"
      }
    >
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2 px-4 py-2 lg:px-10">
        <ul className="flex flex-wrap items-center gap-4">
          {utility.left.map((item, i) => (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              {i === 0 ? (
                <Globe className="size-3 opacity-80" aria-hidden />
              ) : (
                <MapPin className="size-3 opacity-80" aria-hidden />
              )}
              <Link
                href={item.href}
                className="hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <p className="hidden text-center sm:block">
          <Link href={utility.promoHref} className="hover:underline">
            {utility.promo}
          </Link>
        </p>

        <ul className="flex flex-wrap items-center gap-4">
          {utility.right.map((item, i) => (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              {i === 0 ? (
                <ShoppingBag className="size-3 opacity-80" aria-hidden />
              ) : (
                <MessageCircle className="size-3 opacity-80" aria-hidden />
              )}
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
