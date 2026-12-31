import API_PATHS from "@/constants/apiPaths"
import type { HeaderNav } from "@/features/navigation/types/navigation"
import { fetchPublicApi } from "@/lib/public-api"

/**
 * getHeaderNav là một hàm để lấy menu header từ API
 */
export async function getHeaderNav(): Promise<HeaderNav> {
  const res = await fetchPublicApi(API_PATHS.navigation.header)
  if (!res.ok) throw new Error(`Header navigation API returned ${res.status}`)
  return res.json()
}
