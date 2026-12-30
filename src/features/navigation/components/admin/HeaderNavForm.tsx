"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { isAxiosError } from "axios"
import { Loader2, Plus } from "lucide-react"
import {
  useFieldArray,
  useForm,
  useFormContext,
  type Resolver,
} from "react-hook-form"
import { toast } from "sonner"

import { FormInput } from "@/components/FieldCustom/FormInput"
import { PageHeader } from "@/components/UiCustom/PageHeader"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { NavItemEditor } from "@/features/navigation/components/admin/NavItemEditor"
import { NavTextLinkList } from "@/features/navigation/components/admin/NavLinkFields"
import { useUnsavedChangesGuard } from "@/features/navigation/hooks/use-unsaved-changes-guard"
import { useSaveHeaderNav } from "@/features/navigation/hooks/use-navigation-mutations"
import { headerNavQueryOptions } from "@/features/navigation/queries/navigation-query"
import {
  emptyItem,
  headerNavFormSchema,
  headerNavToForm,
  NAV_LIMITS,
  type HeaderNavFormValues,
} from "@/features/navigation/schemas/header-nav-form"
import type { HeaderNav } from "@/features/navigation/types/navigation"
import { getApiErrorMessage } from "@/lib/get-api-error-message"
import { useAuthStore } from "@/stores/auth-store"

export function HeaderNavEditor() {
  const { data, error, isPending, refetch } = useQuery(headerNavQueryOptions())

  if (data) return <HeaderNavForm nav={data} />
  if (isPending) {
    return (
      <p className="flex items-center gap-2 pt-6" role="status">
        <Loader2 className="size-4 animate-spin" aria-hidden /> Đang tải menu...
      </p>
    )
  }
  return (
    <div className="space-y-3 pt-6" role="alert">
      <p>{getApiErrorMessage(error, "Không tải được menu")}</p>
      <Button type="button" variant="outline" onClick={() => void refetch()}>
        Thử lại
      </Button>
    </div>
  )
}

function UtilityBarFields() {
  const { control } = useFormContext<HeaderNavFormValues>()

  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-4 lg:p-6">
      <h2 className="font-medium">Thanh trên cùng</h2>
      <div className="flex flex-wrap items-start gap-3">
        <FormInput
          control={control}
          name="utility.promo"
          label="Thông báo"
          className="min-w-44 flex-1"
        />
        <FormInput
          control={control}
          name="utility.promoHref"
          label="Link thông báo"
          className="min-w-44 flex-1"
        />
      </div>
      <NavTextLinkList
        name="utility.left"
        title="Link bên trái"
        max={NAV_LIMITS.utilityLinks}
      />
      <NavTextLinkList
        name="utility.right"
        title="Link bên phải"
        max={NAV_LIMITS.utilityLinks}
      />
    </section>
  )
}

function HeaderNavForm({ nav }: { nav: HeaderNav }) {
  const queryClient = useQueryClient()
  const save = useSaveHeaderNav()
  const canWrite = useAuthStore((state) =>
    Boolean(state.user?.permissions.includes("catalog:write"))
  )
  const form = useForm<HeaderNavFormValues, unknown, HeaderNav>({
    // Form values are a superset of the schema input (see header-nav-form.ts),
    // which the resolver's types cannot express.
    resolver: zodResolver(headerNavFormSchema) as unknown as Resolver<
      HeaderNavFormValues,
      unknown,
      HeaderNav
    >,
    defaultValues: headerNavToForm(nav),
  })
  const { control } = form
  const { isDirty, isSubmitting } = form.formState
  useUnsavedChangesGuard(isDirty)
  const { fields, append, move, remove } = useFieldArray({
    control,
    name: "items",
    keyName: "key", // the default, "id", would overwrite the item's own id
  })
  const isConflict =
    isAxiosError(save.error) && save.error.response?.status === 409

  async function onSubmit(values: HeaderNav) {
    try {
      form.reset(headerNavToForm(await save.mutateAsync(values)))
    } catch {
      // The mutation hook already shows the error; keep what the user typed.
    }
  }

  async function loadLatest() {
    try {
      const latest = await queryClient.fetchQuery(headerNavQueryOptions())
      form.reset(headerNavToForm(latest))
      save.reset()
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Không tải được menu"))
    }
  }

  return (
    <Form {...form}>
      <form
        className="space-y-6"
        onSubmit={form.handleSubmit(onSubmit, () => {
          toast.error("Kiểm tra lại các ô báo lỗi")
        })}
      >
        <div className="sticky top-14 z-20 -mx-4 border-b border-border bg-background px-4 py-4 lg:top-0 lg:-mx-8 lg:px-8">
          <PageHeader
            title="Quản lý menu"
            description={
              !canWrite
                ? "Bạn chỉ có quyền xem menu."
                : isDirty
                  ? "Có thay đổi chưa lưu."
                  : "Thay đổi chỉ có hiệu lực khi bấm Lưu menu."
            }
            actions={
              <Button type="submit" disabled={!canWrite || isSubmitting}>
                {isSubmitting ? "Đang lưu..." : "Lưu menu"}
              </Button>
            }
          />
        </div>

        {isConflict ? (
          <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-muted p-4 text-sm"
            role="alert"
          >
            <p>
              Menu đã được người khác cập nhật. Nội dung bạn đang nhập vẫn còn
              bên dưới nhưng chưa được lưu.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => void loadLatest()}
            >
              Bỏ thay đổi và tải bản mới nhất
            </Button>
          </div>
        ) : null}

        <UtilityBarFields />

        <section className="space-y-4 rounded-xl border border-border bg-card p-4 lg:p-6">
          <h2 className="font-medium">Mục menu</h2>
          <ul className="space-y-3">
            {fields.map((field, index) => (
              <NavItemEditor
                key={field.key}
                index={index}
                count={fields.length}
                kind={field.kind}
                onMove={move}
                onRemove={remove}
              />
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={fields.length >= NAV_LIMITS.items}
              onClick={() => append(emptyItem("mega"))}
            >
              <Plus aria-hidden /> Thêm mega menu
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={fields.length >= NAV_LIMITS.items}
              onClick={() => append(emptyItem("link"))}
            >
              <Plus aria-hidden /> Thêm link đơn
            </Button>
          </div>
        </section>
      </form>
    </Form>
  )
}
