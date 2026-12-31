import { z } from "zod"

import type { CategoryRecord } from "@/features/catalog/types/product"

/** Same rules as `catalog/rules.rs` and the category DTOs in the API. */
export const categoryFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Nhập tên danh mục")
      .max(120, "Tối đa 120 ký tự"),
    slug: z
      .string()
      .trim()
      .max(100, "Tối đa 100 ký tự")
      .regex(
        /^[a-z0-9]+(-[a-z0-9]+)*$/,
        "Chỉ gồm chữ thường không dấu, số và dấu gạch ngang"
      ),
    description: z
      .string()
      .trim()
      .min(1, "Nhập mô tả danh mục")
      .max(1000, "Tối đa 1000 ký tự"),
    imageUrl: z.string(),
    imageAlt: z.string().trim().max(120, "Tối đa 120 ký tự"),
    homePosition: z
      .string()
      .trim()
      .regex(/^([1-9]\d?)?$/, "Nhập số từ 1 đến 99 hoặc để trống"),
  })
  .refine((value) => !value.imageUrl || value.imageAlt, {
    path: ["imageAlt"],
    message: "Nhập mô tả ảnh",
  })
  .refine((value) => !value.homePosition || value.imageUrl, {
    path: ["imageUrl"],
    message: "Danh mục hiện trên trang chủ phải có ảnh",
  })

export type CategoryFormValues = z.infer<typeof categoryFormSchema>

export function categoryToForm(category?: CategoryRecord): CategoryFormValues {
  return {
    name: category?.name ?? "",
    slug: category?.slug ?? "",
    description: category?.description ?? "",
    imageUrl: category?.imageUrl ?? "",
    imageAlt: category?.imageAlt ?? "",
    homePosition: category?.homePosition?.toString() ?? "",
  }
}

export function formToCategory(values: CategoryFormValues): CategoryRecord {
  return {
    ...values,
    imageUrl: values.imageUrl || undefined,
    imageAlt: values.imageAlt || undefined,
    homePosition: values.homePosition ? Number(values.homePosition) : undefined,
  }
}
