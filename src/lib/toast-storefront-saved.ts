import { toast } from "sonner"

import { refreshStorefront } from "@/services/refresh-storefront"

/** Call after a successful save of anything the storefront shows. */
export async function toastStorefrontSaved(message: string): Promise<void> {
  try {
    await refreshStorefront()
    toast.success(`${message} Tải lại trang cửa hàng để xem.`)
  } catch {
    // The data is saved; the 60s revalidation still picks it up.
    toast.success(`${message} Cửa hàng cập nhật sau khoảng 1 phút.`)
  }
}
