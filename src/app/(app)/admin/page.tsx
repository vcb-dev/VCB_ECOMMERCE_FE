import type { Metadata } from "next"

import { urlPaths } from "@/constants/urlPaths"
import { AdminDashboard } from "@/features/dashboard/components/AdminDashboard"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Tổng quan",
  description: "Khu vực quản trị VCBECOM.",
  path: urlPaths.admin,
  noIndex: true,
})

export default function AdminPage() {
  return <AdminDashboard />
}
