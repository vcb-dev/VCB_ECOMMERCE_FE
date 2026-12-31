"use server"

import { revalidateTag } from "next/cache"
import { cookies } from "next/headers"

import API_PATHS from "@/constants/apiPaths"
import { getServerApiUrl } from "@/lib/env"
import { STOREFRONT_TAG } from "@/lib/public-api"

/** Drops cached API data so the next storefront visit renders the saved one. */
export async function refreshStorefront(): Promise<void> {
  // Server actions are public endpoints, so check the session here too.
  const res = await fetch(`${getServerApiUrl()}${API_PATHS.AUTH.ME}`, {
    headers: { cookie: (await cookies()).toString() },
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`Session check returned ${res.status}`)
  revalidateTag(STOREFRONT_TAG)
}
