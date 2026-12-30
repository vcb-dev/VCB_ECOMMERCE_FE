export function getPublicApiUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL ?? "/api"
}

/** For server-side fetch: absolute, no `/api` prefix. */
export function getServerApiUrl(): string {
  return process.env.API_PROXY_TARGET ?? "http://localhost:3004"
}

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
}

export function getR2PublicBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL ?? "").replace(/\/$/, "")
}
