import Image from "next/image"
import Link from "next/link"

import { urlPaths } from "@/constants/urlPaths"
import { AVAILABILITY_LABELS } from "@/features/catalog/constants/availability"
import type { ProductCard as ProductCardModel } from "@/features/catalog/types/product"
import { formatPrice } from "@/lib/format-price"

interface ProductCardProps {
  product: ProductCardModel
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="relative flex flex-col rounded-xl border border-border bg-card p-4 shadow-xs">
      {product.image ? (
        <div className="relative mb-4 aspect-square overflow-hidden bg-muted">
          <Image
            src={product.image.url}
            alt={product.image.alt}
            fill
            sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {product.categoryName}
      </p>
      <h2 className="mt-1 text-base font-semibold">
        <Link
          href={urlPaths.product(product.slug)}
          className="after:absolute after:inset-0 hover:underline"
        >
          {product.name}
        </Link>
      </h2>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">
        {product.shortDescription}
      </p>
      <p className="mt-4 text-base font-semibold">
        {formatPrice(product.price, product.currency)}
        {product.compareAtPrice ? (
          <span className="ml-2 text-sm font-normal text-muted-foreground line-through">
            {formatPrice(product.compareAtPrice, product.currency)}
          </span>
        ) : null}
      </p>
      {product.availability !== "InStock" ? (
        <p className="mt-1 text-sm text-muted-foreground">
          {AVAILABILITY_LABELS[product.availability]}
        </p>
      ) : null}
    </article>
  )
}
