import Link from "next/link"

import { siteConfig } from "@/constants/site"
import { urlPaths } from "@/constants/urlPaths"

export function StorefrontFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-muted/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <section>
          <h2 className="text-sm font-semibold">{siteConfig.name}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {siteConfig.tagline}
          </p>
        </section>
        <nav aria-label="Chính sách">
          <h2 className="text-sm font-semibold">Chính sách</h2>
          <ul className="mt-2 space-y-1 text-sm">
            <li>
              <Link href={urlPaths.privacy} className="hover:underline">
                Bảo mật
              </Link>
            </li>
            <li>
              <Link href={urlPaths.returns} className="hover:underline">
                Đổi trả
              </Link>
            </li>
            <li>
              <Link href={urlPaths.faq} className="hover:underline">
                Hỏi đáp
              </Link>
            </li>
          </ul>
        </nav>
        <section>
          <h2 className="text-sm font-semibold">Liên hệ</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Email: {siteConfig.email}
            <br />
            Điện thoại: {siteConfig.phone}
          </p>
        </section>
      </div>
    </footer>
  )
}
