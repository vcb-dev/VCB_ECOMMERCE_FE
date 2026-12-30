import API_PATHS from "@/constants/apiPaths"
import type { CategoryRecord } from "@/features/catalog/types/product"
import type { HeaderNav } from "@/features/navigation/types/navigation"
import httpService from "@/services/httpService"

export async function fetchHeaderNav(): Promise<HeaderNav> {
  const { data } = await httpService.get<HeaderNav>(API_PATHS.navigation.header)
  return data
}

export async function saveHeaderNav(payload: HeaderNav): Promise<HeaderNav> {
  const { data } = await httpService.put<HeaderNav>(
    API_PATHS.navigation.header,
    payload
  )
  return data
}

export async function fetchNavCategories(): Promise<CategoryRecord[]> {
  const { data } = await httpService.get<CategoryRecord[]>(
    API_PATHS.catalog.categories
  )
  return data
}
