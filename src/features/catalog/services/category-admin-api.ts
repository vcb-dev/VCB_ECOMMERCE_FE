import API_PATHS from "@/constants/apiPaths"
import type { CategoryRecord } from "@/features/catalog/types/product"
import httpService from "@/services/httpService"

export async function fetchCategories(): Promise<CategoryRecord[]> {
  const { data } = await httpService.get<CategoryRecord[]>(
    API_PATHS.catalog.categories
  )
  return data
}

export async function createCategory(payload: CategoryRecord): Promise<void> {
  await httpService.post(API_PATHS.catalog.categories, payload)
}

export async function updateCategory({
  slug,
  ...payload
}: CategoryRecord): Promise<void> {
  await httpService.put(API_PATHS.catalog.category(slug), payload)
}

export async function deleteCategory(slug: string): Promise<void> {
  await httpService.delete(API_PATHS.catalog.category(slug))
}
