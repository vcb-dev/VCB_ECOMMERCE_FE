import { urlPaths } from "@/constants/urlPaths"
import { MOCK_CATEGORIES } from "@/features/catalog/data/mock-catalog"
import type {
  ProductCard,
  ProductDetail,
  ProductRecord,
} from "@/features/catalog/types/product"

function categoryName(slug: string): string {
  return MOCK_CATEGORIES.find((item) => item.slug === slug)?.name ?? slug
}

export function mapProductToCard(record: ProductRecord): ProductCard {
  return {
    slug: record.slug,
    name: record.name,
    shortDescription: record.shortDescription,
    price: record.price,
    compareAtPrice: record.compareAtPrice,
    currency: record.currency,
    categorySlug: record.categorySlug,
    categoryName: categoryName(record.categorySlug),
    availability: record.availability,
  }
}

export function mapProductToDetail(record: ProductRecord): ProductDetail {
  return {
    ...mapProductToCard(record),
    sku: record.sku,
    brand: record.brand,
    description: record.description,
    specs: record.specs,
    benefits: record.benefits,
    usage: record.usage,
    faqs: record.faqs,
    breadcrumbs: [
      { name: "Trang chủ", path: urlPaths.home },
      { name: "Sản phẩm", path: urlPaths.products },
      {
        name: categoryName(record.categorySlug),
        path: urlPaths.category(record.categorySlug),
      },
      { name: record.name, path: urlPaths.product(record.slug) },
    ],
  }
}
