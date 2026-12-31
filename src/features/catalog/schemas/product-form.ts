import { z } from "zod"

import { siteConfig } from "@/constants/site"
import type {
  ProductDetail,
  ProductInput,
} from "@/features/catalog/types/product"

export const PRODUCT_LIMITS = { images: 8, rows: 30 } as const

function text(max: number, message: string) {
  return z.string().trim().min(1, message).max(max, `Tối đa ${max} ký tự`)
}

function toLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
}

const linesField = z
  .string()
  .refine((value) => toLines(value).length <= PRODUCT_LIMITS.rows, {
    message: `Tối đa ${PRODUCT_LIMITS.rows} dòng`,
  })
  .refine((value) => toLines(value).every((line) => line.length <= 500), {
    message: "Mỗi dòng tối đa 500 ký tự",
  })

/** Same rules as `check_product` in `catalog/rules.rs` in the API. */
export const productFormSchema = z
  .object({
    name: text(150, "Nhập tên sản phẩm"),
    slug: z
      .string()
      .trim()
      .max(100, "Tối đa 100 ký tự")
      .regex(
        /^[a-z0-9]+(-[a-z0-9]+)*$/,
        "Chỉ gồm chữ thường không dấu, số và dấu gạch ngang"
      ),
    categorySlug: z.string().min(1, "Chọn danh mục"),
    sku: text(64, "Nhập mã SKU"),
    brand: text(120, "Nhập thương hiệu"),
    availability: z.enum(["InStock", "OutOfStock", "PreOrder"]),
    price: z.number().int().min(1, "Nhập giá bán"),
    /** 0 means no earlier price. */
    compareAtPrice: z.number().int(),
    shortDescription: text(300, "Nhập mô tả ngắn"),
    description: text(10_000, "Nhập mô tả chi tiết"),
    images: z
      .array(
        z.object({
          url: z.string().min(1, "Tải ảnh lên"),
          alt: text(120, "Nhập mô tả ảnh"),
        })
      )
      .min(1, "Sản phẩm phải có ít nhất 1 ảnh")
      .max(PRODUCT_LIMITS.images),
    specs: z
      .array(
        z.object({
          label: text(120, "Nhập tên thông số"),
          value: text(500, "Nhập giá trị"),
        })
      )
      .max(PRODUCT_LIMITS.rows),
    benefits: linesField,
    usage: linesField,
    faqs: z
      .array(
        z.object({
          question: text(300, "Nhập câu hỏi"),
          answer: text(2000, "Nhập câu trả lời"),
        })
      )
      .max(PRODUCT_LIMITS.rows),
  })
  .refine(
    (value) => !value.compareAtPrice || value.compareAtPrice > value.price,
    { path: ["compareAtPrice"], message: "Giá cũ phải cao hơn giá bán" }
  )

export type ProductFormValues = z.infer<typeof productFormSchema>
// Chuyển đổi sản phẩm thành dữ liệu form
export function productToForm(product?: ProductDetail): ProductFormValues {
  return {
    name: product?.name ?? "",
    slug: product?.slug ?? "",
    categorySlug: product?.categorySlug ?? "",
    sku: product?.sku ?? "",
    brand: product?.brand ?? siteConfig.name,
    availability: product?.availability ?? "InStock",
    price: product?.price ?? 0,
    compareAtPrice: product?.compareAtPrice ?? 0,
    shortDescription: product?.shortDescription ?? "",
    description: product?.description ?? "",
    images: product?.images.length ? product.images : [{ url: "", alt: "" }],
    specs: product?.specs ?? [],
    benefits: product?.benefits.join("\n") ?? "",
    usage: product?.usage.join("\n") ?? "",
    faqs: product?.faqs ?? [],
  }
}

// Chuyển đổi dữ liệu form thành sản phẩm
export function formToProduct(values: ProductFormValues): ProductInput {
  return {
    ...values,
    compareAtPrice: values.compareAtPrice || undefined,
    benefits: toLines(values.benefits),
    usage: toLines(values.usage),
  }
}
