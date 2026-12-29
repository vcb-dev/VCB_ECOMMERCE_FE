import { postLogout } from "@/lib/post-logout"
import { queryClient } from "@/lib/query-client"
import { useAuthStore } from "@/stores/auth-store"

let sessionResetInProgress = false

export function isSessionResetInProgress(): boolean {
  return sessionResetInProgress
}

type ResetSessionOptions = {
  revokeServer?: boolean
}

export async function resetSession(
  options: ResetSessionOptions = {}
): Promise<void> {
  if (sessionResetInProgress) return
  sessionResetInProgress = true

  await queryClient.cancelQueries()

  if (options.revokeServer) {
    try {
      await postLogout()
    } catch {
      // Cookie có thể đã hết hạn — vẫn clear local.
    }
  }

  queryClient.clear()
  useAuthStore.getState().logout()
  sessionResetInProgress = false
}
