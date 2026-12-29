"use client"

import { useQuery } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

import { urlPaths } from "@/constants/urlPaths"
import { meQueryOptions } from "@/queries/auth-query"
import { useAuthStore } from "@/stores/auth-store"

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const setUser = useAuthStore((state) => state.setUser)
  const { data, isLoading, isError } = useQuery(meQueryOptions(true))

  useEffect(() => {
    if (data) setUser(data)
  }, [data, setUser])

  useEffect(() => {
    if (isError) router.replace(urlPaths.login)
  }, [isError, router])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (isError || !data) {
    return null
  }

  return <>{children}</>
}
