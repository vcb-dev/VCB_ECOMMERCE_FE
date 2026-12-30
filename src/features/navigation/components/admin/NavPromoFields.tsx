import { Plus } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { useFieldArray, useFormContext } from "react-hook-form"
import { toast } from "sonner"

import { FormInput } from "@/components/FieldCustom/FormInput"
import { Button } from "@/components/ui/button"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { uploadMedia } from "@/features/media/services/media-api"
import { RowActions } from "@/features/navigation/components/admin/RowActions"
import {
  emptyPromo,
  NAV_LIMITS,
  type HeaderNavFormValues,
} from "@/features/navigation/schemas/header-nav-form"
import { getApiErrorMessage } from "@/lib/get-api-error-message"
import { mediaPublicUrl } from "@/lib/media"

type PromoListPath = `items.${number}.panel.columns.${number}.promos`
/**
 * Function để hiển thị ảnh cho quảng cáo
 * hiển thị ở phần trên cùng của quảng cáo
 */
function PromoImageField({ name }: { name: `${PromoListPath}.${number}` }) {
  const { control } = useFormContext<HeaderNavFormValues>()
  const [uploading, setUploading] = useState(false)

  async function upload(file: File, onChange: (url: string) => void) {
    setUploading(true)
    try {
      const media = await uploadMedia(file)
      const url = mediaPublicUrl(media.key, media.publicUrl)
      if (!url) throw new Error("Chưa cấu hình địa chỉ công khai cho ảnh")
      onChange(url)
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Không tải được ảnh lên"))
    } finally {
      setUploading(false)
    }
  }

  return (
    <FormField
      control={control}
      name={`${name}.imageSrc`}
      render={({ field }) => (
        <FormItem className="min-w-44 flex-1">
          <FormLabel>
            {uploading ? "Đang tải ảnh..." : "Ảnh (tỷ lệ 4:5)"}
          </FormLabel>
          {field.value ? (
            <div className="relative aspect-[4/5] w-24 overflow-hidden bg-muted">
              <Image
                src={field.value}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
          ) : null}
          <FormControl>
            <Input
              ref={field.ref}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              disabled={uploading}
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (file) void upload(file, field.onChange)
              }}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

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
          <PromoImageField name={`${name}.${index}`} />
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
