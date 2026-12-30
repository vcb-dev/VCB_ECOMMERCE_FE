import type { NextConfig } from "next"
import type { RemotePattern } from "next/dist/shared/lib/image-config"

const apiProxyTarget = process.env.API_PROXY_TARGET ?? "http://localhost:3004"

const unsplashPattern: RemotePattern = {
  protocol: "https",
  hostname: "images.unsplash.com",
  pathname: "/**",
}

function r2RemotePattern(): RemotePattern[] {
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
        pathname: "/**",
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
    remotePatterns: [...r2RemotePattern(), unsplashPattern],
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
