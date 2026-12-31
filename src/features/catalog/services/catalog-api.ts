import API_PATHS from "@/constants/apiPaths"
import { MOCK_PRODUCTS } from "@/features/catalog/data/mock-catalog"
import {
  mapProductToCard,
  mapProductToDetail,
} from "@/features/catalog/mappers/map-product"
import type {
  CategoryRecord,
  ProductCard,
  ProductDetail,
} from "@/features/catalog/types/product"
import { fetchPublicApi } from "@/lib/public-api"

export async function listCategories(): Promise<CategoryRecord[]> {
  const res = await fetchPublicApi(API_PATHS.catalog.categories)
  if (!res.ok) throw new Error(`Categories API returned ${res.status}`)
  return res.json()
}

/** Categories staff placed on the home page, in their chosen order. */
export async function listHomeCategories(): Promise<
  (CategoryRecord & { imageUrl: string })[]
> {
  return (await listCategories())
    .flatMap((item) =>
      item.homePosition && item.imageUrl
        ? [{ ...item, imageUrl: item.imageUrl, order: item.homePosition }]
        : []
    )
    .sort((a, b) => a.order - b.order)
}

export async function getCategoryBySlug(
  slug: string
): Promise<CategoryRecord | null> {
  const res = await fetchPublicApi(
    API_PATHS.catalog.category(encodeURIComponent(slug))
  )
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`Category API returned ${res.status}`)
  return res.json()
}

export async function listProducts(): Promise<ProductCard[]> {
  return MOCK_PRODUCTS.map(mapProductToCard)
}

export async function listProductsByCategory(
  categorySlug: string
): Promise<ProductCard[]> {
  const res = await fetchPublicApi(
    `${API_PATHS.catalog.products}?category=${encodeURIComponent(categorySlug)}`
  )
  if (!res.ok) throw new Error(`Category products API returned ${res.status}`)
  return res.json()
}

export async function getProductBySlug(
  slug: string
): Promise<ProductDetail | null> {
  const record = MOCK_PRODUCTS.find((item) => item.slug === slug)
  return record ? mapProductToDetail(record) : null
}

export async function listProductSlugs(): Promise<string[]> {
  return MOCK_PRODUCTS.map((item) => item.slug)
}

export async function listCategorySlugs(): Promise<string[]> {
  return (await listCategories()).map((item) => item.slug)
}
