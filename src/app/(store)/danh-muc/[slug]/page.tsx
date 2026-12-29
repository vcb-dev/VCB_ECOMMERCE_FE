import type { Metadata } from "next"

import { StorePagePlaceholder } from "@/components/storefront/StorePagePlaceholder"
import { listCategorySlugs } from "@/features/catalog/services/catalog-api"
import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata } from "@/lib/seo"

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export const revalidate = 60

export async function generateStaticParams() {
  const slugs = await listCategorySlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  return buildPageMetadata({
    title: `Danh mục: ${slug}`,
    description: `Danh mục sản phẩm ${slug} — VCBECOM.`,
    path: urlPaths.category(slug),
  })
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  return <StorePagePlaceholder title={`Danh mục: ${slug}`} />
}