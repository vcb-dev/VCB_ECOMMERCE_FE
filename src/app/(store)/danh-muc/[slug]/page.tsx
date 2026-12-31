import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Breadcrumbs } from "@/components/storefront/Breadcrumbs"
import { urlPaths } from "@/constants/urlPaths"
import { ProductCard } from "@/features/catalog/components/ProductCard"
import {
  getCategoryBySlug,
  listCategorySlugs,
  listProductsByCategory,
} from "@/features/catalog/services/catalog-api"
import {
  JsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
  itemListJsonLd,
} from "@/lib/seo"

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
  const category = await getCategoryBySlug(slug)
  if (!category) notFound()
  return buildPageMetadata({
    title: category.name,
    description: category.description,
    path: urlPaths.category(slug),
    image: category.imageUrl,
  })
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) notFound()
  const products = await listProductsByCategory(slug)
  const breadcrumbs = [
    { name: "Trang chủ", path: urlPaths.home },
    { name: "Sản phẩm", path: urlPaths.products },
    { name: category.name, path: urlPaths.category(slug) },
  ]

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 lg:px-8">
      <JsonLd
        data={[
          breadcrumbJsonLd(breadcrumbs),
          itemListJsonLd(
            products.map((product) => ({
              name: product.name,
              path: urlPaths.product(product.slug),
            }))
          ),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <h1 className="mt-6 text-2xl font-semibold tracking-tight">
        {category.name}
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed whitespace-pre-line text-muted-foreground">
        {category.description}
      </p>
      {products.length > 0 ? (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.slug} className="grid">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8">Danh mục này chưa có sản phẩm.</p>
      )}
    </div>
  )
}
