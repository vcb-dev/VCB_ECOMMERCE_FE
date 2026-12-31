import type { Metadata } from "next"

import { urlPaths } from "@/constants/urlPaths"
import { CategoryManager } from "@/features/catalog/components/admin/CategoryManager"
import { buildPageMetadata } from "@/lib/seo"
/**
 * Metadata cho trang quản lý danh mục sản phẩm
 * buildPageMetadata là một hàm helper để tạo metadata cho trang -> mục đích để SEO
 */
export const metadata: Metadata = buildPageMetadata({
  title: "Quản lý danh mục",
  description: "Thêm, sửa và xóa danh mục sản phẩm.",
  path: urlPaths.adminCategories,
  noIndex: true,
})

export default function AdminCategoriesPage() {
  return <CategoryManager />
}
