import { queryOptions } from "@tanstack/react-query"

import API_PATHS from "@/constants/apiPaths"
import httpService from "@/services/httpService"

async function countOf(path: string): Promise<number> {
  const { data } = await httpService.get<unknown[]>(path)
  return data.length
}

export const dashboardKeys = {
  all: ["dashboard"] as const,
  counts: () => [...dashboardKeys.all, "counts"] as const,
}

// shortcut: counts full lists, add a count endpoint once the catalog is paginated
export function contentCountsQueryOptions() {
  return queryOptions({
    queryKey: dashboardKeys.counts(),
    queryFn: async () => {
      const [products, categories, articles] = await Promise.all([
        countOf(API_PATHS.catalog.products),
        countOf(API_PATHS.catalog.categories),
        countOf(API_PATHS.articles.list),
      ])
      return { products, categories, articles }
    },
  })
}
