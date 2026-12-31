import { queryOptions } from "@tanstack/react-query"

import { fetchProducts } from "@/features/catalog/services/product-admin-api"

export const productKeys = {
  all: ["products"] as const,
  list: () => [...productKeys.all, "list"] as const,
}

export function productsQueryOptions() {
  return queryOptions({
    queryKey: productKeys.list(),
    queryFn: fetchProducts,
  })
}
