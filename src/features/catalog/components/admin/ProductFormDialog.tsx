import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import { useForm, useWatch } from "react-hook-form"

import { FormInput } from "@/components/FieldCustom/FormInput"
import { FormMoneyInput } from "@/components/FieldCustom/FormMoneyInput"
import { FormSelect } from "@/components/FieldCustom/FormSelect"
import { FormTextarea } from "@/components/FieldCustom/FormTextarea"
import { ConfirmDialog } from "@/components/UiCustom/DialogConfirm"
import { FormDialog } from "@/components/UiCustom/FormDialog"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import {
  ProductFaqFields,
  ProductImageFields,
  ProductSpecFields,
} from "@/features/catalog/components/admin/ProductListFields"
import { AVAILABILITY_LABELS } from "@/features/catalog/constants/availability"
import {
  useCreateProduct,
  useUpdateProduct,
} from "@/features/catalog/hooks/use-product-mutations"
import { categoriesQueryOptions } from "@/features/catalog/queries/category-query"
import {
  formToProduct,
  productFormSchema,
  productToForm,
  type ProductFormValues,
} from "@/features/catalog/schemas/product-form"
import type { ProductDetail } from "@/features/catalog/types/product"
import { slugify } from "@/lib/slugify"

const FORM_ID = "product-form"
const AVAILABILITY_OPTIONS = Object.entries(AVAILABILITY_LABELS).map(
  ([value, label]) => ({ value, label })
)

interface ProductFormDialogProps {
  /** Omit to create a new product. */
  product?: ProductDetail
  onClose: () => void
}

export function ProductFormDialog({
  product,
  onClose,
}: ProductFormDialogProps) {
  const create = useCreateProduct()
  const update = useUpdateProduct()
  const { data: categories = [] } = useQuery(categoriesQueryOptions())
  const [confirmingClose, setConfirmingClose] = useState(false)
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: productToForm(product),
  })
  const { control, setValue } = form
  const { isDirty, isSubmitting, isSubmitted, dirtyFields } = form.formState
  const name = useWatch({ control, name: "name" })
  const suggestSlug = !product && !dirtyFields.slug

  useEffect(() => {
    if (suggestSlug) {
      setValue("slug", slugify(name), { shouldValidate: isSubmitted })
    }
  }, [suggestSlug, name, isSubmitted, setValue])

  function requestClose() {
    if (isSubmitting) return
    if (isDirty) setConfirmingClose(true)
    else onClose()
  }

  async function onSubmit(values: ProductFormValues) {
    try {
      await (product ? update : create).mutateAsync(formToProduct(values))
      onClose()
    } catch {
      // The mutation hook already shows the error; keep what the user typed.
    }
  }

  return (
    <>
      <FormDialog
        open
        onOpenChange={(open) => {
          if (!open) requestClose()
        }}
        contentClassName="sm:max-w-3xl"
        title={product ? "Sửa sản phẩm" : "Thêm sản phẩm"}
        description={
          product
            ? "Slug là địa chỉ trang đã công khai nên không đổi được."
            : "Slug là địa chỉ trang và không đổi được sau khi tạo."
        }
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={requestClose}
            >
              Hủy
            </Button>
            <Button type="submit" form={FORM_ID} disabled={isSubmitting}>
              {isSubmitting ? "Đang lưu..." : "Lưu"}
            </Button>
          </>
        }
      >
        <Form {...form}>
          <form
            id={FORM_ID}
            className="space-y-6"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <div className="grid items-start gap-4 sm:grid-cols-2">
              <FormInput
                control={control}
                name="name"
                label="Tên sản phẩm"
                placeholder="Nhẫn bạc đính đá"
                required
              />
              <FormInput
                control={control}
                name="slug"
                label="Slug"
                placeholder="nhan-bac-dinh-da"
                disabled={Boolean(product)}
                required
              />
              <FormSelect
                control={control}
                name="categorySlug"
                label="Danh mục"
                placeholder="Chọn danh mục"
                options={categories.map((category) => ({
                  value: category.slug,
                  label: category.name,
                }))}
                required
              />
              <FormSelect
                control={control}
                name="availability"
                label="Tình trạng"
                options={AVAILABILITY_OPTIONS}
                required
              />
              <FormInput
                control={control}
                name="sku"
                label="Mã SKU"
                placeholder="NHAN-001"
                required
              />
              <FormInput
                control={control}
                name="brand"
                label="Thương hiệu"
                required
              />
              <FormMoneyInput
                control={control}
                name="price"
                label="Giá bán (đ)"
                required
              />
              <FormMoneyInput
                control={control}
                name="compareAtPrice"
                label="Giá cũ (đ), để trống nếu không giảm"
              />
            </div>
            <ProductImageFields />
            <FormTextarea
              control={control}
              name="shortDescription"
              label="Mô tả ngắn (hiện trên Google, nên dưới 155 ký tự)"
              rows={2}
              required
            />
            <FormTextarea
              control={control}
              name="description"
              label="Mô tả chi tiết"
              rows={6}
              required
            />
            <ProductSpecFields />
            <FormTextarea
              control={control}
              name="benefits"
              label="Điểm nổi bật (mỗi dòng một ý)"
              rows={3}
            />
            <FormTextarea
              control={control}
              name="usage"
              label="Cách dùng, bảo quản (mỗi dòng một bước)"
              rows={3}
            />
            <ProductFaqFields />
          </form>
        </Form>
      </FormDialog>
      <ConfirmDialog
        open={confirmingClose}
        onOpenChange={setConfirmingClose}
        title="Bỏ thay đổi"
        message="Nội dung bạn vừa nhập chưa được lưu và sẽ mất."
        onConfirm={onClose}
      />
    </>
  )
}
