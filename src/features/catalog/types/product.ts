export type ProductAvailability = "InStock" | "OutOfStock" | "PreOrder"

export interface ProductSpec {
  label: string
  value: string
}

export interface ProductFaq {
  question: string
  answer: string
}

export interface ProductImage {
  url: string
  alt: string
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
  sku: string
  /** Main image; absent on products saved before images existed. */
  image?: ProductImage
}

export interface ProductDetail extends Omit<ProductCard, "image"> {
  brand: string
  description: string
  images: ProductImage[]
  specs: ProductSpec[]
  benefits: string[]
  usage: string[]
  faqs: ProductFaq[]
  breadcrumbs: { name: string; path: string }[]
}

/** What staff can write; the API derives the rest. */
export type ProductInput = Omit<
  ProductDetail,
  "categoryName" | "currency" | "breadcrumbs"
>
