import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { productKeys } from "@/features/catalog/queries/product-query"
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from "@/features/catalog/services/product-admin-api"
import { getApiErrorMessage } from "@/lib/get-api-error-message"
import { toastStorefrontSaved } from "@/lib/toast-storefront-saved"

function useProductMutation<T>(
  mutationFn: (input: T) => Promise<void>,
  successMessage: string,
  errorMessage: string
) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: async () => {
      void queryClient.invalidateQueries({ queryKey: productKeys.all })
      await toastStorefrontSaved(successMessage)
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, errorMessage))
    },
  })
}

export const useCreateProduct = () =>
  useProductMutation(
    createProduct,
    "Đã thêm sản phẩm.",
    "Không thêm được sản phẩm"
  )

export const useUpdateProduct = () =>
  useProductMutation(
    updateProduct,
    "Đã lưu sản phẩm.",
    "Không lưu được sản phẩm"
  )

export const useDeleteProduct = () =>
  useProductMutation(
    deleteProduct,
    "Đã xóa sản phẩm.",
    "Không xóa được sản phẩm"
  )
