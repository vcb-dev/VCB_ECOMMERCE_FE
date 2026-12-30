import { AdminShell } from "@/components/admin/AdminShell"
import { ProtectedRoute } from "@/components/auth/ProtectedRoute"

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ProtectedRoute>
      <AdminShell>{children}</AdminShell>
    </ProtectedRoute>
  )
}
