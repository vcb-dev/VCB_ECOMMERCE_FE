"use client"

import { useState } from "react"
import type { Control, FieldPath, FieldValues } from "react-hook-form"
import { toast } from "sonner"

import { ImageLightbox } from "@/components/UiCustom/ImageLightbox"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { uploadMedia } from "@/features/media/services/media-api"
import type { MediaFolder } from "@/features/media/types/media"
import { getApiErrorMessage } from "@/lib/get-api-error-message"
import { mediaPublicUrl } from "@/lib/media"
import { cn } from "@/lib/utils"

interface FormImageProps<T extends FieldValues> {
  control: Control<T>
  name: FieldPath<T>
  label: string
  className?: string
  folder?: MediaFolder
  /**
   * previewClassName là className cho ảnh preview
   */
  previewClassName: string
}

/**
 * FormImage là một component để tải ảnh lên và hiển thị ảnh trong form
 */
export function FormImage<T extends FieldValues>({
  control,
  name,
  label,
  className,
  folder,
  previewClassName,
}: FormImageProps<T>) {
  const [uploading, setUploading] = useState(false)

  async function upload(file: File, onChange: (url: string) => void) {
    setUploading(true)
    try {
      const media = await uploadMedia(file, folder)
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
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          <FormLabel>{uploading ? "Đang tải ảnh..." : label}</FormLabel>
          {field.value ? (
            <ImageLightbox
              src={field.value}
              title={label}
              sizes="96px"
              className={cn("w-24", previewClassName)}
            />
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
