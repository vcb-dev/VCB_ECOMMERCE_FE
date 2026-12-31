import { Plus } from "lucide-react"
import { useFieldArray, useFormContext } from "react-hook-form"

import { FormInput } from "@/components/FieldCustom/FormInput"
import { Button } from "@/components/ui/button"
import { RowActions } from "@/components/UiCustom/RowActions"
import { NavLeafList } from "@/features/navigation/components/admin/NavLinkFields"
import { NavPromoFields } from "@/features/navigation/components/admin/NavPromoFields"
import {
  emptyGroup,
  NAV_LIMITS,
  type HeaderNavFormValues,
} from "@/features/navigation/schemas/header-nav-form"
import type { NavColumn } from "@/features/navigation/types/navigation"

type ColumnPath = `items.${number}.panel.columns.${number}`

export const COLUMN_KIND_LABELS: Record<NavColumn["kind"], string> = {
  groups: "Nhóm link",
  links: "Danh sách link",
  promos: "Quảng cáo",
}
/** Danh sách nhóm link */
function NavGroupList({ name }: { name: `${ColumnPath}.groups` }) {
  const { control } = useFormContext<HeaderNavFormValues>()
  const { fields, append, move, remove } = useFieldArray({ control, name })

  return (
    <div className="space-y-4">
      {fields.map((field, index) => (
        <div
          key={field.id}
          className="space-y-3 border-l-2 border-border pl-4"
          role="group"
          aria-label={`Nhóm ${index + 1}`}
        >
          <div className="flex flex-wrap items-start gap-3">
            <FormInput
              control={control}
              name={`${name}.${index}.heading`}
              label="Tên nhóm"
              className="min-w-44 flex-1"
            />
            <FormInput
              control={control}
              name={`${name}.${index}.viewAllHref`}
              label="Link xem tất cả (không bắt buộc)"
              placeholder="/san-pham"
              className="min-w-44 flex-1"
            />
            <FormInput
              control={control}
              name={`${name}.${index}.viewAllLabel`}
              label="Nhãn xem tất cả"
              placeholder="Xem tất cả"
              className="min-w-44 flex-1"
            />
            <div className="pt-6">
              <RowActions
                name={`nhóm ${index + 1}`}
                index={index}
                count={fields.length}
                onMove={move}
                onRemove={remove}
                confirmMessage="Xóa nhóm này và mọi link bên trong?"
              />
            </div>
          </div>
          <NavLeafList name={`${name}.${index}.links`} />
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={fields.length >= NAV_LIMITS.groups}
        onClick={() => append(emptyGroup())}
      >
        <Plus aria-hidden /> Thêm nhóm
      </Button>
    </div>
  )
}

interface NavColumnEditorProps {
  name: ColumnPath
  kind: NavColumn["kind"]
}

/** Component chỉnh sửa cột */
export function NavColumnEditor({ name, kind }: NavColumnEditorProps) {
  const { control } = useFormContext<HeaderNavFormValues>()

  if (kind === "promos") return <NavPromoFields name={`${name}.promos`} />

  return (
    <div className="space-y-4">
      <FormInput control={control} name={`${name}.title`} label="Tiêu đề cột" />
      {kind === "groups" ? (
        <NavGroupList name={`${name}.groups`} />
      ) : (
        <NavLeafList name={`${name}.links`} />
      )}
    </div>
  )
}
