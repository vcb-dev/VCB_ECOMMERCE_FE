import type { MetadataRoute } from "next"

import { getSiteUrl } from "@/lib/env"

const AI_USER_AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "Google-Extended",
  "Googlebot",
  "ClaudeBot",
  "PerplexityBot",
  "Applebot-Extended",
  "Bytespider",
]

export default function robots(): MetadataRoute.Robots {
  const origin = getSiteUrl()
  const privatePaths = ["/admin", "/login", "/api", "/preview"]

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privatePaths,
      },
      {
        userAgent: AI_USER_AGENTS,
        allow: "/",
        disallow: privatePaths,
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  }
}
