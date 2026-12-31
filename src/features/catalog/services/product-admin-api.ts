import API_PATHS from "@/constants/apiPaths"
import type {
  ProductCard,
  ProductDetail,
  ProductInput,
} from "@/features/catalog/types/product"
import httpService from "@/services/httpService"

export async function fetchProducts(): Promise<ProductCard[]> {
  const { data } = await httpService.get<ProductCard[]>(
    API_PATHS.catalog.products
  )
  return data
}

export async function fetchProduct(slug: string): Promise<ProductDetail> {
  const { data } = await httpService.get<ProductDetail>(
    API_PATHS.catalog.product(slug)
  )
  return data
}

export async function createProduct(payload: ProductInput): Promise<void> {
  await httpService.post(API_PATHS.catalog.products, payload)
}

export async function updateProduct({
  slug,
  ...payload
}: ProductInput): Promise<void> {
  await httpService.put(API_PATHS.catalog.product(slug), payload)
}

export async function deleteProduct(slug: string): Promise<void> {
  await httpService.delete(API_PATHS.catalog.product(slug))
}
