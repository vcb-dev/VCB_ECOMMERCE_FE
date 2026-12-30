import { queryOptions } from "@tanstack/react-query"

import {
  fetchHeaderNav,
  fetchNavCategories,
} from "@/features/navigation/services/navigation-admin-api"

export const navigationKeys = {
  all: ["navigation"] as const,
  header: () => [...navigationKeys.all, "header"] as const,
  categories: () => [...navigationKeys.all, "categories"] as const,
}

export function headerNavQueryOptions() {
  return queryOptions({
    queryKey: navigationKeys.header(),
    queryFn: fetchHeaderNav,
    // Thời gian lưu cache là 0 để xóa cache khi có thay đổi
    gcTime: 0,
  })
}

export function navCategoriesQueryOptions() {
  return queryOptions({
    queryKey: navigationKeys.categories(),
    queryFn: fetchNavCategories,
  })
}
