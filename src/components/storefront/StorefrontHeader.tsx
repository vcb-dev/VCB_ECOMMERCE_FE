import Link from "next/link"

import { siteConfig } from "@/constants/site"
import { urlPaths } from "@/constants/urlPaths"

const NAV = [
  { href: urlPaths.products, label: "Sản phẩm" },
  { href: urlPaths.articles, label: "Bài viết" },
  { href: urlPaths.faq, label: "Hỏi đáp" },
  { href: urlPaths.about, label: "Về chúng tôi" },
] as const

export function StorefrontHeader() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href={urlPaths.home} className="font-semibold tracking-tight">
          {siteConfig.name}
        </Link>
        <nav aria-label="Chính">
          <ul className="flex flex-wrap items-center gap-4 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
