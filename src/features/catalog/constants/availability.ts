import type { ProductAvailability } from "@/features/catalog/types/product"

export const AVAILABILITY_LABELS: Record<ProductAvailability, string> = {
  InStock: "Còn hàng",
  OutOfStock: "Hết hàng",
  PreOrder: "Đặt trước",
}
