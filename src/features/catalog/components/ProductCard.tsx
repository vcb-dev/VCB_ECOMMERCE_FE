import Link from "next/link"

import { urlPaths } from "@/constants/urlPaths"
import type { ProductCard as ProductCardModel } from "@/features/catalog/types/product"
import { formatPrice } from "@/lib/format-price"

interface ProductCardProps {
  product: ProductCardModel
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex flex-col rounded-xl border border-border bg-card p-4 shadow-xs">
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {product.categoryName}
      </p>
      <h2 className="mt-1 text-base font-semibold">
        <Link
          href={urlPaths.product(product.slug)}
          className="hover:underline"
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
    </article>
  )
}
