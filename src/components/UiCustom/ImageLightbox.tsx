"use client"

import { XIcon } from "lucide-react"
import Image from "next/image"
import { Dialog as DialogPrimitive } from "radix-ui"

import {
  Dialog,
  DialogClose,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

interface ImageLightboxProps {
  src: string
  title: string
  /**
   * sizes là kích thước của ảnh thumbnail, cho `next/image` để tối ưu SEO
   */
  sizes: string
  /**
   * className là className cho ảnh thumbnail
   */
  className: string
}

/** Thumbnail that opens the original file, uncropped and never enlarged. */
export function ImageLightbox({
  src,
  title,
  sizes,
  className,
}: ImageLightboxProps) {
  return (
    <Dialog>
      <DialogTrigger
        aria-label={`Xem ảnh lớn: ${title}`}
        className={cn(
          "relative block cursor-zoom-in overflow-hidden bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
      >
        <Image src={src} alt="" fill sizes={sizes} className="object-cover" />
      </DialogTrigger>
      <DialogPortal>
        {/* z-60: also covers a form dialog (z-51) that contains the thumbnail. */}
        <DialogOverlay className="z-60 bg-black/80" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-60 outline-none"
        >
          <DialogTitle className="sr-only">{title}</DialogTitle>
          <DialogClose
            aria-label="Đóng ảnh"
            className="group absolute inset-0 cursor-zoom-out outline-none"
          >
            <span className="absolute inset-4 sm:inset-12">
              <Image
                src={src}
                alt=""
                fill
                unoptimized
                className="object-scale-down"
              />
            </span>
            <span className="absolute top-3 right-3 rounded-full bg-black/60 p-2 text-white group-focus-visible:ring-2 group-focus-visible:ring-white">
              <XIcon aria-hidden className="size-5" />
            </span>
          </DialogClose>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
}
