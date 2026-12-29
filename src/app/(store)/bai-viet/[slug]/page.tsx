import type { Metadata } from "next"

import { StorePagePlaceholder } from "@/components/storefront/StorePagePlaceholder"
import { listArticleSlugs } from "@/features/article/services/article-api"
import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata } from "@/lib/seo"

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

export const revalidate = 60

export async function generateStaticParams() {
  const slugs = await listArticleSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  return buildPageMetadata({
    title: `Bài viết: ${slug}`,
    description: `Bài viết ${slug} — VCBECOM.`,
    path: urlPaths.article(slug),
  })
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  return <StorePagePlaceholder title={`Bài viết: ${slug}`} />
}