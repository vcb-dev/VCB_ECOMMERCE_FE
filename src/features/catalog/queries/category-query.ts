import { queryOptions } from "@tanstack/react-query"

import { fetchCategories } from "@/features/catalog/services/category-admin-api"

export const categoryKeys = {
  all: ["categories"] as const,
  list: () => [...categoryKeys.all, "list"] as const,
}

export function categoriesQueryOptions() {
  return queryOptions({
    queryKey: categoryKeys.list(),
    queryFn: fetchCategories,
  })
}
