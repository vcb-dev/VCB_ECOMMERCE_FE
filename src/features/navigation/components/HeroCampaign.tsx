import Image from "next/image"
import Link from "next/link"
import { Pause, VolumeX } from "lucide-react"

import { PREVIEW_HERO } from "@/features/navigation/data/mock-luxury-nav"
import { cn } from "@/lib/utils"

interface HeroCampaignProps {
  displayFontClass?: string
}

export function HeroCampaign({ displayFontClass }: HeroCampaignProps) {
  const hero = PREVIEW_HERO

  return (
  <>
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <Image
          src={hero.imageSrc}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/20 to-black/35" />
      </div>

      <section
        className="relative flex min-h-[100svh] flex-col justify-end px-4 pb-16 text-white lg:px-10 lg:pb-20"
        aria-labelledby="preview-hero-title"
      >
        <div className="mx-auto w-full max-w-[1600px]">
          <p className="text-[11px] tracking-[0.25em] uppercase text-white/90">
            {hero.eyebrow}
          </p>
          <h1
            id="preview-hero-title"
            className={cn(
              "mt-3 max-w-xl text-4xl leading-tight font-medium tracking-tight sm:text-5xl lg:text-6xl",
              displayFontClass
            )}
          >
            {hero.title}
          </h1>
          <p className="mt-3 max-w-md text-sm tracking-[0.12em] text-white/85 uppercase">
            {hero.subtitle}
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80">
            {hero.imageAlt}
          </p>
          <Link
            href={hero.ctaHref}
            className="pointer-events-auto mt-8 inline-flex w-fit border border-white px-8 py-3 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors hover:bg-white hover:text-black"
          >
            {hero.ctaLabel}
          </Link>
        </div>

        <div className="absolute right-4 bottom-6 hidden gap-4 text-[10px] tracking-widest uppercase sm:flex lg:right-10">
          <span className="inline-flex items-center gap-1.5">
            <Pause className="size-3.5" aria-hidden /> Tạm dừng
          </span>
          <span className="inline-flex items-center gap-1.5">
            <VolumeX className="size-3.5" aria-hidden /> Tắt tiếng
          </span>
        </div>
      </section>
    </>
  )
}