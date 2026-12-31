import { ChevronDown, ChevronRight, Plus } from "lucide-react"
import { useState } from "react"
import { useFieldArray, useFormContext, useWatch } from "react-hook-form"

import { FormInput } from "@/components/FieldCustom/FormInput"
import { Button } from "@/components/ui/button"
import { RowActions } from "@/components/UiCustom/RowActions"
import {
  COLUMN_KIND_LABELS,
  NavColumnEditor,
} from "@/features/navigation/components/admin/NavColumnEditor"
import {
  NavTargetFields,
  NavTextLinkList,
} from "@/features/navigation/components/admin/NavLinkFields"
import {
  emptyColumn,
  NAV_LIMITS,
  type HeaderNavFormValues,
} from "@/features/navigation/schemas/header-nav-form"
import type {
  NavColumn,
  NavTopItem,
} from "@/features/navigation/types/navigation"

const COLUMN_KINDS = Object.keys(COLUMN_KIND_LABELS) as NavColumn["kind"][]

/** Component chỉnh sửa panel */
function NavPanelFields({ index }: { index: number }) {
  const { control } = useFormContext<HeaderNavFormValues>()
  const name = `items.${index}.panel.columns` as const
  const { fields, append, move, remove } = useFieldArray({ control, name })

  return (
    <div className="space-y-6">
      {fields.map((field, columnIndex) => (
        <section
          key={field.id}
          className="space-y-3 rounded-lg border border-border p-4"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-medium">
              Cột {columnIndex + 1}: {COLUMN_KIND_LABELS[field.kind]}
            </h3>
            <RowActions
              name={`cột ${columnIndex + 1}`}
              index={columnIndex}
              count={fields.length}
              onMove={move}
              onRemove={remove}
              confirmMessage="Xóa cột này và mọi nội dung bên trong?"
            />
          </div>
          <NavColumnEditor name={`${name}.${columnIndex}`} kind={field.kind} />
        </section>
      ))}
      <div className="flex flex-wrap gap-2">
        {COLUMN_KINDS.map((kind) => (
          <Button
            key={kind}
            type="button"
            variant="outline"
            size="sm"
            disabled={fields.length >= NAV_LIMITS.columns}
            onClick={() => append(emptyColumn(kind))}
          >
            <Plus aria-hidden /> Thêm cột: {COLUMN_KIND_LABELS[kind]}
          </Button>
        ))}
      </div>
      <NavTextLinkList
        name={`items.${index}.panel.footerLinks`}
        title="Link chân menu"
        max={NAV_LIMITS.links}
      />
    </div>
  )
}

/** Component chỉnh sửa mục */
interface NavItemEditorProps {
  index: number
  count: number
  kind: NavTopItem["kind"]
  onMove: (from: number, to: number) => void
  onRemove: (index: number) => void
}

/** Component chỉnh sửa mục */
export function NavItemEditor({
  index,
  count,
  kind,
  onMove,
  onRemove,
}: NavItemEditorProps) {
  const { control, formState } = useFormContext<HeaderNavFormValues>()
  const label = useWatch({ control, name: `items.${index}.label` })
  const [expanded, setExpanded] = useState(!label)
  const hasError = Boolean(formState.errors.items?.[index])
  // Open on error, and stay open once the user has fixed it.
  if (hasError && !expanded) setExpanded(true)
  const Chevron = expanded ? ChevronDown : ChevronRight

  return (
    <li className="rounded-lg border border-border">
      <div className="flex items-center justify-between gap-3 p-3">
        <button
          type="button"
          className="flex flex-1 items-center gap-2 rounded-md text-left focus-visible:outline-2"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <Chevron className="size-4" aria-hidden />
          <span className="font-medium">{label || "Mục mới"}</span>
          <span className="text-sm text-muted-foreground">
            {kind === "mega" ? "Mega menu" : "Link đơn"}
          </span>
        </button>
        <RowActions
          name={`mục ${label || index + 1}`}
          index={index}
          count={count}
          onMove={onMove}
          onRemove={onRemove}
          confirmMessage={`Xóa mục "${label || "Mục mới"}" và mọi nội dung bên trong?`}
        />
      </div>
      {expanded ? (
        <div className="space-y-6 border-t border-border p-4">
          <div className="flex flex-wrap items-start gap-3">
            <FormInput
              control={control}
              name={`items.${index}.label`}
              label="Tên mục"
              className="min-w-44 flex-1"
            />
            {kind === "link" ? (
              <NavTargetFields name={`items.${index}.link`} />
            ) : null}
          </div>
          {kind === "mega" ? <NavPanelFields index={index} /> : null}
        </div>
      ) : null}
    </li>
  )
}
