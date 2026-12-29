import { getR2PublicBaseUrl } from "@/lib/env"

export function mediaPublicUrl(key: string, publicUrl?: string | null): string | null {
  if (publicUrl) return publicUrl
  const base = getR2PublicBaseUrl()
  if (!base || !key) return null
  return `${base}/${key.replace(/^\//, "")}`
}
