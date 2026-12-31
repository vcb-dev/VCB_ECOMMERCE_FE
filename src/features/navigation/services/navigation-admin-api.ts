import API_PATHS from "@/constants/apiPaths"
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
