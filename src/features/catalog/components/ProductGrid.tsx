import { ProductCard } from "@/features/catalog/components/ProductCard"
import type { ProductCard as ProductCardModel } from "@/features/catalog/types/product"

export function ProductGrid({ products }: { products: ProductCardModel[] }) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <li key={product.slug} className="grid">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}
