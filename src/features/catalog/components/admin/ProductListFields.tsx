import { Plus } from "lucide-react"
import { useFieldArray, useFormContext } from "react-hook-form"

import { FormImage } from "@/components/FieldCustom/FormImage"
import { FormInput } from "@/components/FieldCustom/FormInput"
import { FormTextarea } from "@/components/FieldCustom/FormTextarea"
import { RowActions } from "@/components/UiCustom/RowActions"
import { Button } from "@/components/ui/button"
import {
  PRODUCT_LIMITS,
  type ProductFormValues,
} from "@/features/catalog/schemas/product-form"

const ROW_CLASS = "flex flex-wrap items-start gap-3"

// Phần ảnh sản phẩm
export function ProductImageFields() {
  const { control, formState } = useFormContext<ProductFormValues>()
  const { fields, append, move, remove } = useFieldArray({
    control,
    name: "images",
  })
  const error = formState.errors.images?.root ?? formState.errors.images

  return (
    <fieldset className="space-y-4">
      <legend className="mb-2 font-medium">
        Ảnh sản phẩm (ảnh đầu tiên là ảnh chính)
      </legend>
      {fields.map((field, index) => (
        <div key={field.id} className={ROW_CLASS}>
          <FormImage
            control={control}
            name={`images.${index}.url`}
            label={`Ảnh ${index + 1} (nên dùng ảnh vuông)`}
            folder="products"
            className="min-w-44 flex-1"
            previewClassName="aspect-square"
          />
          <FormInput
            control={control}
            name={`images.${index}.alt`}
            label="Mô tả ảnh"
            placeholder="Nhẫn bạc đính đá, chụp chính diện"
            className="min-w-44 flex-1"
            required
          />
          <div className="pt-6">
            <RowActions
              name={`ảnh ${index + 1}`}
              index={index}
              count={fields.length}
              onMove={move}
              onRemove={remove}
            />
          </div>
        </div>
      ))}
      {error?.message ? (
        <p role="alert" className="text-sm text-destructive">
          {error.message}
        </p>
      ) : null}
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={fields.length >= PRODUCT_LIMITS.images}
        onClick={() => append({ url: "", alt: "" })}
      >
        <Plus aria-hidden /> Thêm ảnh
      </Button>
    </fieldset>
  )
}

// Phần thông số sản phẩm
export function ProductSpecFields() {
  const { control } = useFormContext<ProductFormValues>()
  const { fields, append, move, remove } = useFieldArray({
    control,
    name: "specs",
  })

  return (
    <fieldset className="space-y-4">
      <legend className="mb-2 font-medium">Thông số</legend>
      {fields.map((field, index) => (
        <div key={field.id} className={ROW_CLASS}>
          <FormInput
            control={control}
            name={`specs.${index}.label`}
            label="Tên"
            placeholder="Chất liệu"
            className="min-w-36 flex-1"
          />
          <FormInput
            control={control}
            name={`specs.${index}.value`}
            label="Giá trị"
            placeholder="Bạc 925"
            className="min-w-44 flex-2"
          />
          <div className="pt-6">
            <RowActions
              name={`thông số ${index + 1}`}
              index={index}
              count={fields.length}
              onMove={move}
              onRemove={remove}
            />
          </div>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={fields.length >= PRODUCT_LIMITS.rows}
        onClick={() => append({ label: "", value: "" })}
      >
        <Plus aria-hidden /> Thêm thông số
      </Button>
    </fieldset>
  )
}

// Phần câu hỏi thường gặp
export function ProductFaqFields() {
  const { control } = useFormContext<ProductFormValues>()
  const { fields, append, move, remove } = useFieldArray({
    control,
    name: "faqs",
  })

  return (
    <fieldset className="space-y-4">
      <legend className="mb-2 font-medium">Câu hỏi thường gặp</legend>
      {fields.map((field, index) => (
        <div key={field.id} className={ROW_CLASS}>
          <div className="min-w-56 flex-1 space-y-3">
            <FormInput
              control={control}
              name={`faqs.${index}.question`}
              label={`Câu hỏi ${index + 1}`}
              placeholder="Nhẫn có đổi được cỡ không?"
            />
            <FormTextarea
              control={control}
              name={`faqs.${index}.answer`}
              label="Trả lời"
              rows={2}
            />
          </div>
          <div className="pt-6">
            <RowActions
              name={`câu hỏi ${index + 1}`}
              index={index}
              count={fields.length}
              onMove={move}
              onRemove={remove}
            />
          </div>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={fields.length >= PRODUCT_LIMITS.rows}
        onClick={() => append({ question: "", answer: "" })}
      >
        <Plus aria-hidden /> Thêm câu hỏi
      </Button>
    </fieldset>
  )
}
