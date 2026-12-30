import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { navigationKeys } from "@/features/navigation/queries/navigation-query"
import { saveHeaderNav } from "@/features/navigation/services/navigation-admin-api"
import { refreshHeaderNav } from "@/features/navigation/services/refresh-header-nav"
import { getApiErrorMessage } from "@/lib/get-api-error-message"

export function useSaveHeaderNav() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: saveHeaderNav,
    onSuccess: async () => {
      void queryClient.invalidateQueries({ queryKey: navigationKeys.header() })
      try {
        await refreshHeaderNav()
        toast.success("Đã lưu menu. Tải lại trang chủ để xem menu mới.")
      } catch {
        // The menu is saved; the 60s revalidation still picks it up.
        toast.success("Đã lưu menu. Trang chủ cập nhật sau khoảng 1 phút.")
      }
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Không lưu được menu"))
    },
  })
}
