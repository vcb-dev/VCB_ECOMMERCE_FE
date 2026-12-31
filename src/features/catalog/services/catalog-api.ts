import API_PATHS from "@/constants/apiPaths"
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

/** Lấy danh sách danh mục được đặt trên trang chủ, theo thứ tự được chọn. */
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

/** Lấy danh mục theo slug */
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
  const res = await fetchPublicApi(API_PATHS.catalog.products)
  if (!res.ok) throw new Error(`Products API returned ${res.status}`)
  return res.json()
}

/** Lấy danh sách sản phẩm theo danh mục */
export async function listProductsByCategory(
  categorySlug: string
): Promise<ProductCard[]> {
  const res = await fetchPublicApi(
    `${API_PATHS.catalog.products}?category=${encodeURIComponent(categorySlug)}`
  )
  if (!res.ok) throw new Error(`Category products API returned ${res.status}`)
  return res.json()
}
/** Lấy sản phẩm theo slug */
export async function getProductBySlug(
  slug: string
): Promise<ProductDetail | null> {
  const res = await fetchPublicApi(
    API_PATHS.catalog.product(encodeURIComponent(slug))
  )
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`Product API returned ${res.status}`)
  return res.json()
}

/** Lấy danh sách slug của sản phẩm */
export async function listProductSlugs(): Promise<string[]> {
  return (await listProducts()).map((item) => item.slug)
}

/** Lấy danh sách slug của danh mục */
export async function listCategorySlugs(): Promise<string[]> {
  return (await listCategories()).map((item) => item.slug)
}
