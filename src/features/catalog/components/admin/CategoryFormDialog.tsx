import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm, useWatch } from "react-hook-form"

import { FormImage } from "@/components/FieldCustom/FormImage"
import { FormInput } from "@/components/FieldCustom/FormInput"
import { FormTextarea } from "@/components/FieldCustom/FormTextarea"
import { FormDialog } from "@/components/UiCustom/FormDialog"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import {
  useCreateCategory,
  useUpdateCategory,
} from "@/features/catalog/hooks/use-category-mutations"
import {
  categoryFormSchema,
  categoryToForm,
  formToCategory,
  type CategoryFormValues,
} from "@/features/catalog/schemas/category-form"
import type { CategoryRecord } from "@/features/catalog/types/product"
import { slugify } from "@/lib/slugify"

const FORM_ID = "category-form"

interface CategoryFormDialogProps {
  /** Omit to create a new category. */
  category?: CategoryRecord
  onClose: () => void
}

export function CategoryFormDialog({
  category,
  onClose,
}: CategoryFormDialogProps) {
  const create = useCreateCategory()
  const update = useUpdateCategory()
  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: categoryToForm(category),
  })
  const { control, setValue } = form
  const { isSubmitting, isSubmitted, dirtyFields } = form.formState
  const name = useWatch({ control, name: "name" })
  const suggestSlug = !category && !dirtyFields.slug

  useEffect(() => {
    if (suggestSlug) {
      setValue("slug", slugify(name), { shouldValidate: isSubmitted })
    }
  }, [suggestSlug, name, isSubmitted, setValue])

  async function onSubmit(values: CategoryFormValues) {
    try {
      await (category ? update : create).mutateAsync(formToCategory(values))
      onClose()
    } catch {
      // The mutation hook already shows the error; keep what the user typed.
    }
  }

  return (
    <FormDialog
      open
      onOpenChange={(open) => {
        if (!open && !isSubmitting) onClose()
      }}
      title={category ? "Sửa danh mục" : "Thêm danh mục"}
      description={
        category
          ? "Slug là địa chỉ trang đã công khai nên không đổi được."
          : "Slug là địa chỉ trang và không đổi được sau khi tạo."
      }
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={onClose}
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
          className="space-y-4"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormInput
            control={control}
            name="name"
            label="Tên danh mục"
            placeholder="Nhẫn vàng"
            required
          />
          <FormInput
            control={control}
            name="slug"
            label="Slug"
            placeholder="nhan-vang"
            disabled={Boolean(category)}
            required
          />
          <FormTextarea
            control={control}
            name="description"
            label="Mô tả (hiện đầu trang danh mục và trên Google)"
            rows={5}
            required
          />
          <FormImage
            control={control}
            name="imageUrl"
            label="Ảnh dọc (tỷ lệ 2:3)"
            previewClassName="aspect-[2/3]"
          />
          <FormInput
            control={control}
            name="imageAlt"
            label="Mô tả ảnh"
            placeholder="Nhẫn vàng đính đá trên nền trắng"
          />
          <FormInput
            control={control}
            name="homePosition"
            label="Vị trí trên trang chủ (để trống nếu không hiện)"
            placeholder="1"
          />
        </form>
      </Form>
    </FormDialog>
  )
}
