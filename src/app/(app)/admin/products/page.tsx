import type { Metadata } from "next"

import { urlPaths } from "@/constants/urlPaths"
import { ProductManager } from "@/features/catalog/components/admin/ProductManager"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Quản lý sản phẩm",
  description: "Thêm, sửa và xóa sản phẩm.",
  path: urlPaths.adminProducts,
  noIndex: true,
})

export default function AdminProductsPage() {
  return <ProductManager />
}
