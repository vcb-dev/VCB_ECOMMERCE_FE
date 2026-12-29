import type { Metadata } from "next"

import { StorePagePlaceholder } from "@/components/storefront/StorePagePlaceholder"
import { listProductSlugs } from "@/features/catalog/services/catalog-api"
import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata } from "@/lib/seo"

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export const revalidate = 60

export async function generateStaticParams() {
  const slugs = await listProductSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  return buildPageMetadata({
    title: `Sản phẩm: ${slug}`,
    description: `Trang sản phẩm ${slug} — VCBECOM.`,
    path: urlPaths.product(slug),
  })
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  return <StorePagePlaceholder title={`Sản phẩm: ${slug}`} />
}