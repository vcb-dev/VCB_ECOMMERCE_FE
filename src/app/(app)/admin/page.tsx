import type { Metadata } from "next"

import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Quản trị",
  description: "Khu vực quản trị VCBECOM.",
  path: urlPaths.admin,
  noIndex: true,
})

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-2xl font-semibold">Quản trị</h1>
      <p className="mt-3 text-muted-foreground">
        Khu vực sau đăng nhập. Thêm catalog, đơn hàng, bài viết theo feature
        folder <code>src/features/&lt;feature&gt;/</code>.
      </p>
    </main>
  )
}
