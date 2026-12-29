import type { NextConfig } from "next"

const apiProxyTarget = process.env.API_PROXY_TARGET ?? "http://localhost:3003"

function r2RemotePattern() {
  const raw = process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL?.trim()
  if (!raw) return []
  try {
    const url = new URL(raw)
    const protocol = url.protocol.replace(":", "")
    if (protocol !== "http" && protocol !== "https") return []
    return [
      {
        protocol,
        hostname: url.hostname,
        pathname: "/**" as const,
      },
    ]
  } catch {
    return []
  }
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    remotePatterns: r2RemotePattern(),
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiProxyTarget}/:path*`,
      },
    ]
  },
}

export default nextConfig
