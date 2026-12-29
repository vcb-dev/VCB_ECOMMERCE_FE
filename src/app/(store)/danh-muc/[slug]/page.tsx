import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Breadcrumbs } from "@/components/storefront/Breadcrumbs"
import { ProductCard } from "@/features/catalog/components/ProductCard"
import {
  getCategoryBySlug,
  listCategorySlugs,
  listProductsByCategory,
} from "@/features/catalog/services/catalog-api"
import { urlPaths } from "@/constants/urlPaths"
import {
  JsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
  itemListJsonLd,
} from "@/lib/seo"

export const revalidate = 60

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await listCategorySlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) {
    return buildPageMetadata({
      title: "Không tìm thấy danh mục",
      description: "Danh mục không tồn tại.",
      path: urlPaths.category(slug),
      noIndex: true,
    })
  }

  return buildPageMetadata({
    title: category.name,
    description: category.description,
    path: urlPaths.category(category.slug),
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
    { name: category.name, path: urlPaths.category(category.slug) },
  ]

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(breadcrumbs),
          itemListJsonLd(
            products.map((item) => ({
              name: item.name,
              path: urlPaths.product(item.slug),
            }))
          ),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">
        {category.name}
      </h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        {category.description}
      </p>
      {products.length === 0 ? (
        <p className="mt-8">Chưa có sản phẩm trong danh mục này.</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </>
  )
}
