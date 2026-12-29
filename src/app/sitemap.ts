import type { MetadataRoute } from "next"

import { urlPaths } from "@/constants/urlPaths"
import { listArticleSlugs } from "@/features/article/services/article-api"
import {
  listCategorySlugs,
  listProductSlugs,
} from "@/features/catalog/services/catalog-api"
import { absoluteUrl } from "@/lib/seo"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [productSlugs, categorySlugs, articleSlugs] = await Promise.all([
    listProductSlugs(),
    listCategorySlugs(),
    listArticleSlugs(),
  ])

  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl(urlPaths.home), changeFrequency: "daily", priority: 1 },
    {
      url: absoluteUrl(urlPaths.products),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: absoluteUrl(urlPaths.articles),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    { url: absoluteUrl(urlPaths.faq), changeFrequency: "monthly", priority: 0.6 },
    {
      url: absoluteUrl(urlPaths.about),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl(urlPaths.privacy),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl(urlPaths.returns),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ]

  const products = productSlugs.map((slug) => ({
    url: absoluteUrl(urlPaths.product(slug)),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  const categories = categorySlugs.map((slug) => ({
    url: absoluteUrl(urlPaths.category(slug)),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  const articles = articleSlugs.map((slug) => ({
    url: absoluteUrl(urlPaths.article(slug)),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  return [...staticPages, ...products, ...categories, ...articles]
}
