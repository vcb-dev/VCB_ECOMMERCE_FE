export type ProductAvailability = "InStock" | "OutOfStock" | "PreOrder"

export interface ProductSpec {
  label: string
  value: string
}

export interface ProductFaq {
  question: string
  answer: string
}

export interface ProductRecord {
  id: string
  slug: string
  name: string
  shortDescription: string
  description: string
  price: number
  compareAtPrice?: number
  currency: "VND"
  sku: string
  brand: string
  availability: ProductAvailability
  categorySlug: string
  specs: ProductSpec[]
  benefits: string[]
  usage: string[]
  faqs: ProductFaq[]
}

export interface CategoryRecord {
  slug: string
  name: string
  description: string
  imageUrl?: string
  imageAlt?: string
  /** Order on the home page; absent when the category is not shown there. */
  homePosition?: number
}

export interface ProductCard {
  slug: string
  name: string
  shortDescription: string
  price: number
  compareAtPrice?: number
  currency: "VND"
  categorySlug: string
  categoryName: string
  availability: ProductAvailability
}

export interface ProductDetail extends ProductCard {
  sku: string
  brand: string
  description: string
  specs: ProductSpec[]
  benefits: string[]
  usage: string[]
  faqs: ProductFaq[]
  breadcrumbs: { name: string; path: string }[]
}
