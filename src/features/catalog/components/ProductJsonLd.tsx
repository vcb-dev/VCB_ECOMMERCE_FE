import type { ProductDetail } from "@/features/catalog/types/product"
import { urlPaths } from "@/constants/urlPaths"
import {
  JsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  productJsonLd,
} from "@/lib/seo"

interface ProductJsonLdProps {
  product: ProductDetail
}

export function ProductJsonLd({ product }: ProductJsonLdProps) {
  const path = urlPaths.product(product.slug)
  const graphs = [
    productJsonLd({
      name: product.name,
      description: product.description,
      path,
      sku: product.sku,
      brand: product.brand,
      images: product.images.map((image) => image.url),
      price: product.price,
      currency: product.currency,
      availability: product.availability,
    }),
    breadcrumbJsonLd(product.breadcrumbs),
    ...(product.faqs.length > 0 ? [faqJsonLd(product.faqs)] : []),
  ]

  return <JsonLd data={graphs} />
}
