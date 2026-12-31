import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { navigationKeys } from "@/features/navigation/queries/navigation-query"
import { saveHeaderNav } from "@/features/navigation/services/navigation-admin-api"
import { getApiErrorMessage } from "@/lib/get-api-error-message"
import { toastStorefrontSaved } from "@/lib/toast-storefront-saved"

export function useSaveHeaderNav() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: saveHeaderNav,
    onSuccess: async () => {
      void queryClient.invalidateQueries({ queryKey: navigationKeys.header() })
      await toastStorefrontSaved("Đã lưu menu.")
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Không lưu được menu"))
    },
  })
}
