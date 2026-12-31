import { Plus } from "lucide-react"
import { useFieldArray, useFormContext } from "react-hook-form"

import { FormImage } from "@/components/FieldCustom/FormImage"
import { FormInput } from "@/components/FieldCustom/FormInput"
import { Button } from "@/components/ui/button"
import { RowActions } from "@/features/navigation/components/admin/RowActions"
import {
  emptyPromo,
  NAV_LIMITS,
  type HeaderNavFormValues,
} from "@/features/navigation/schemas/header-nav-form"

type PromoListPath = `items.${number}.panel.columns.${number}.promos`
/**
 * Function để hiển thị các trường cho quảng cáo
 */
export function NavPromoFields({ name }: { name: PromoListPath }) {
  const { control } = useFormContext<HeaderNavFormValues>()
  const { fields, append, move, remove } = useFieldArray({ control, name })

  return (
    <div className="space-y-4">
      {fields.map((field, index) => (
        <div key={field.id} className="flex flex-wrap items-start gap-3">
          <FormImage
            control={control}
            name={`${name}.${index}.imageSrc`}
            label="Ảnh (tỷ lệ 4:5)"
            className="min-w-44 flex-1"
            previewClassName="aspect-[4/5]"
          />
          <FormInput
            control={control}
            name={`${name}.${index}.imageAlt`}
            label="Mô tả ảnh"
            placeholder="Nhẫn vàng đính đá"
            className="min-w-44 flex-1"
          />
          <FormInput
            control={control}
            name={`${name}.${index}.title`}
            label="Tiêu đề"
            className="min-w-44 flex-1"
          />
          <FormInput
            control={control}
            name={`${name}.${index}.href`}
            label="Link"
            placeholder="/san-pham hoặc https://..."
            className="min-w-44 flex-1"
          />
          <div className="pt-6">
            <RowActions
              name={`quảng cáo ${index + 1}`}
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
        disabled={fields.length >= NAV_LIMITS.promos}
        onClick={() => append(emptyPromo())}
      >
        <Plus aria-hidden /> Thêm quảng cáo
      </Button>
    </div>
  )
}
