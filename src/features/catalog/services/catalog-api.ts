import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "@/features/catalog/data/mock-catalog"
import {
  mapProductToCard,
  mapProductToDetail,
} from "@/features/catalog/mappers/map-product"
import type {
  CategoryRecord,
  ProductCard,
  ProductDetail,
} from "@/features/catalog/types/product"

export async function listCategories(): Promise<CategoryRecord[]> {
  // ponytail: mock until Nest catalog exists. Swap body to fetch + mapper.
  return MOCK_CATEGORIES
}

export async function getCategoryBySlug(
  slug: string
): Promise<CategoryRecord | null> {
  return MOCK_CATEGORIES.find((item) => item.slug === slug) ?? null
}

export async function listProducts(): Promise<ProductCard[]> {
  return MOCK_PRODUCTS.map(mapProductToCard)
}

export async function listProductsByCategory(
  categorySlug: string
): Promise<ProductCard[]> {
  return MOCK_PRODUCTS.filter((item) => item.categorySlug === categorySlug).map(
    mapProductToCard
  )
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
  return MOCK_CATEGORIES.map((item) => item.slug)
}
