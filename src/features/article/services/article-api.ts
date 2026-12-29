import { MOCK_ARTICLES } from "@/features/article/data/mock-articles"
import type { ArticleCard, ArticleRecord } from "@/features/article/types/article"

export async function listArticles(): Promise<ArticleCard[]> {
  return MOCK_ARTICLES.map((item) => ({
    slug: item.slug,
    title: item.title,
    description: item.description,
    datePublished: item.datePublished,
  }))
}

export async function getArticleBySlug(
  slug: string
): Promise<ArticleRecord | null> {
  return MOCK_ARTICLES.find((item) => item.slug === slug) ?? null
}

export async function listArticleSlugs(): Promise<string[]> {
  return MOCK_ARTICLES.map((item) => item.slug)
}
