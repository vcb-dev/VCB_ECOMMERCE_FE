import { useQuery } from "@tanstack/react-query"
import { Plus } from "lucide-react"
import { useFieldArray, useFormContext, useWatch } from "react-hook-form"

import { FormInput } from "@/components/FieldCustom/FormInput"
import { FormSelect } from "@/components/FieldCustom/FormSelect"
import { Button } from "@/components/ui/button"
import { RowActions } from "@/features/navigation/components/admin/RowActions"
import { navCategoriesQueryOptions } from "@/features/navigation/queries/navigation-query"
import {
  emptyLeaf,
  emptyTextLink,
  NAV_LIMITS,
  type HeaderNavFormValues,
} from "@/features/navigation/schemas/header-nav-form"

const TARGET_OPTIONS = [
  { value: "path", label: "Đường dẫn trong site" },
  { value: "category", label: "Danh mục" },
  { value: "external", label: "Link ngoài" },
] as const

type ColumnPath = `items.${number}.panel.columns.${number}`
type LeafListPath =
  | `${ColumnPath}.links`
  | `${ColumnPath}.groups.${number}.links`
type TextListPath =
  | "utility.left"
  | "utility.right"
  | `items.${number}.panel.footerLinks`

interface NavTargetFieldsProps {
  name: `items.${number}.link` | `${LeafListPath}.${number}`
}
/**
 * Function để hiển thị các trường cho loại link
 */
export function NavTargetFields({ name }: NavTargetFieldsProps) {
  const { control } = useFormContext<HeaderNavFormValues>()
  const target = useWatch({ control, name: `${name}.target` })
  const { data: categories = [] } = useQuery(navCategoriesQueryOptions())

  return (
    <>
      <FormSelect
        control={control}
        name={`${name}.target`}
        label="Loại link"
        options={TARGET_OPTIONS}
        className="min-w-44 flex-1"
      />
      {target === "category" ? (
        <FormSelect
          control={control}
          name={`${name}.categorySlug`}
          label="Danh mục"
          placeholder="Chọn danh mục"
          options={categories.map((category) => ({
            value: category.slug,
            label: category.name,
          }))}
          className="min-w-44 flex-1"
        />
      ) : (
        <FormInput
          control={control}
          name={`${name}.href`}
          label="Link"
          placeholder={target === "external" ? "https://..." : "/san-pham"}
          className="min-w-44 flex-1"
        />
      )}
    </>
  )
}

/**
 * Function để hiển thị các trường cho danh sách link
 */
export function NavLeafList({ name }: { name: LeafListPath }) {
  const { control } = useFormContext<HeaderNavFormValues>()
  const { fields, append, move, remove } = useFieldArray({ control, name })

  return (
    <div className="space-y-3">
      {fields.map((field, index) => (
        <div key={field.id} className="flex flex-wrap items-start gap-3">
          <FormInput
            control={control}
            name={`${name}.${index}.label`}
            label="Nhãn"
            className="min-w-44 flex-1"
          />
          <NavTargetFields name={`${name}.${index}`} />
          <div className="pt-6">
            <RowActions
              name={`link ${index + 1}`}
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
        disabled={fields.length >= NAV_LIMITS.links}
        onClick={() => append(emptyLeaf())}
      >
        <Plus aria-hidden /> Thêm link
      </Button>
    </div>
  )
}

/**
 * Function để hiển thị các trường cho danh sách link text
 */
interface NavTextLinkListProps {
  name: TextListPath
  title: string
  max: number
}

/**
 * Function để hiển thị các trường cho danh sách link text
 */
export function NavTextLinkList({ name, title, max }: NavTextLinkListProps) {
  const { control } = useFormContext<HeaderNavFormValues>()
  const { fields, append, move, remove } = useFieldArray({ control, name })

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium">{title}</legend>
      {fields.map((field, index) => (
        <div key={field.id} className="flex flex-wrap items-start gap-3">
          <FormInput
            control={control}
            name={`${name}.${index}.label`}
            label="Nhãn"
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
              name={`link ${index + 1}`}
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
        disabled={fields.length >= max}
        onClick={() => append(emptyTextLink())}
      >
        <Plus aria-hidden /> Thêm link
      </Button>
    </fieldset>
  )
}
