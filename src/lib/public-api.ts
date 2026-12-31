import { getServerApiUrl } from "@/lib/env"

export const STOREFRONT_TAG = "storefront"

/**
 * fetchPublicApi là một hàm để lấy dữ liệu từ API public
 */
export function fetchPublicApi(path: string): Promise<Response> {
  return fetch(`${getServerApiUrl()}${path}`, {
    next: { revalidate: 60, tags: [STOREFRONT_TAG] },
  })
}
