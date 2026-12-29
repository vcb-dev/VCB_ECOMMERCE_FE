export function getPublicApiUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL ?? "/api"
}

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
}

export function getR2PublicBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL ?? "").replace(/\/$/, "")
}
