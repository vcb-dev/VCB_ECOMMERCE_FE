import type { Metadata } from "next"

import { LoginForm } from "@/features/auth/components/LoginForm"
import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Đăng nhập",
  description: "Đăng nhập khu vực quản trị VCBECOM.",
  path: urlPaths.login,
  noIndex: true,
})

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <LoginForm />
    </div>
  )
}
