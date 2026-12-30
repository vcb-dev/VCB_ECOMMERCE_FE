"use server"

import { revalidateTag } from "next/cache"
import { cookies } from "next/headers"

import API_PATHS from "@/constants/apiPaths"
import { HEADER_NAV_TAG } from "@/features/navigation/constants/cache-tags"
import { getServerApiUrl } from "@/lib/env"

/** Xóa cache của menu để khi truy cập lại trang web sẽ hiển thị menu đã lưu */
export async function refreshHeaderNav(): Promise<void> {
  // Server actions là các endpoints công khai, nên kiểm tra session ở đây cũng như vậy
  const res = await fetch(`${getServerApiUrl()}${API_PATHS.AUTH.ME}`, {
    headers: { cookie: (await cookies()).toString() },
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`Session check returned ${res.status}`)
  revalidateTag(HEADER_NAV_TAG)
}
