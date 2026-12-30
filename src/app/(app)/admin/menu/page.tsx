import type { Metadata } from "next"

import { urlPaths } from "@/constants/urlPaths"
import { HeaderNavEditor } from "@/features/navigation/components/admin/HeaderNavForm"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Quản lý menu",
  description: "Chỉnh sửa menu storefront.",
  path: urlPaths.adminMenu,
  noIndex: true,
})

export default function AdminMenuPage() {
  return <HeaderNavEditor />
}
