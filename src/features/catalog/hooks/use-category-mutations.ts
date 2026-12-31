import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { categoryKeys } from "@/features/catalog/queries/category-query"
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "@/features/catalog/services/category-admin-api"
import { getApiErrorMessage } from "@/lib/get-api-error-message"
import { toastStorefrontSaved } from "@/lib/toast-storefront-saved"

function useCategoryMutation<T>(
  mutationFn: (input: T) => Promise<void>,
  successMessage: string,
  errorMessage: string
) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: async () => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all })
      await toastStorefrontSaved(successMessage)
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, errorMessage))
    },
  })
}

export const useCreateCategory = () =>
  useCategoryMutation(
    createCategory,
    "Đã thêm danh mục.",
    "Không thêm được danh mục"
  )

export const useUpdateCategory = () =>
  useCategoryMutation(
    updateCategory,
    "Đã lưu danh mục.",
    "Không lưu được danh mục"
  )

export const useDeleteCategory = () =>
  useCategoryMutation(
    deleteCategory,
    "Đã xóa danh mục.",
    "Không xóa được danh mục"
  )
