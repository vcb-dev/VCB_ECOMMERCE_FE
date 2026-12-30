import API_PATHS from "@/constants/apiPaths"
import { HEADER_NAV_TAG } from "@/features/navigation/constants/cache-tags"
import type { HeaderNav } from "@/features/navigation/types/navigation"
import { getServerApiUrl } from "@/lib/env"

/** Server only. Ném lỗi nếu không thành công để ISR giữ trang web cuối cùng tốt */
export async function getHeaderNav(): Promise<HeaderNav> {
  const res = await fetch(
    `${getServerApiUrl()}${API_PATHS.navigation.header}`,
    {
      next: { revalidate: 60, tags: [HEADER_NAV_TAG] },
    }
  )
  if (!res.ok) throw new Error(`Header navigation API returned ${res.status}`)
  return res.json()
}
