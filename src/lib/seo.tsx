import type { Metadata } from "next"

import { siteConfig } from "@/constants/site"
import { getSiteUrl } from "@/lib/env"

interface PageSeoInput {
  title: string
  description: string
  path: string
  image?: string
  type?: "website" | "article"
  noIndex?: boolean
}

/**
 * absoluteUrl là một hàm để tạo URL tuyệt đối
 */
export function absoluteUrl(path: string): string {
  const origin = getSiteUrl().replace(/\/$/, "")
  if (!path || path === "/") return origin
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`
}

/**
 * buildPageMetadata là một hàm để tạo metadata cho trang
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  noIndex = false,
}: PageSeoInput): Metadata {
  const url = absoluteUrl(path)
  const isHome = path === "/"
  const brandedTitle = isHome
    ? `${siteConfig.name} | ${siteConfig.tagline}`
    : `${title} | ${siteConfig.name}`

  return {
    title: isHome ? { absolute: brandedTitle } : title,
    description,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: brandedTitle,
      description,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
  }
}

/**
 * JSON-LD là một định dạng dữ liệu để mô tả các thực thể trên web
 * Ví dụ: sản phẩm, tổ chức, article, FAQ, ... để tối ưu SEO
 * JSON-LD được sử dụng để mô tả các thực thể trên web và được sử dụng bởi các công cụ tìm kiếm
 * Ví dụ: Google, Bing, ... để hiển thị thông tin trang web trong kết quả tìm kiếm
 * Ví dụ về JSON-LD:
 * {
 *   "@context": "https://schema.org",
 *   "@type": "Product",
 *   "name": "Sản phẩm",
 *   "description": "Mô tả sản phẩm",
 *   "sku": "1234567890",
 *   "brand": "Brand",
 * }
 * Ví dụ về JSON-LD:
 * {
 *   "@context": "https://schema.org",
 *   "@type": "Organization",
 *   "name": "Tổ chức",
 *   "url": "https://example.com",
 *   "email": "contact@example.com",
 * }
 */
/**
 * JsonLd là một hàm để tạo JSON-LD cho trang
 */
export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[]
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Staff-entered text must not be able to close the script tag. để tránh xảy ra lỗi khi hiển thị text
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}

/**
 * organizationJsonLd là một hàm để tạo JSON-LD cho tổ chức
 */
export function organizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalName,
    url: absoluteUrl("/"),
    email: siteConfig.email,
    telephone: siteConfig.phone,
  }
}

/**
 * webSiteJsonLd là một hàm để tạo JSON-LD cho trang web
 */
export function webSiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    inLanguage: siteConfig.language,
    potentialAction: {
      "@type": "SearchAction",
      target: `${absoluteUrl("/san-pham")}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  }
}

/**
 * breadcrumbJsonLd là một hàm để tạo JSON-LD cho breadcrumb
 */
export function breadcrumbJsonLd(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

interface ProductJsonLdInput {
  name: string
  description: string
  path: string
  sku: string
  brand: string
  price: number
  currency: string
  availability: "InStock" | "OutOfStock" | "PreOrder"
}

/**
 * productJsonLd là một hàm để tạo JSON-LD cho sản phẩm
 */
export function productJsonLd(
  input: ProductJsonLdInput
): Record<string, unknown> {
  const availabilityMap = {
    InStock: "https://schema.org/InStock",
    OutOfStock: "https://schema.org/OutOfStock",
    PreOrder: "https://schema.org/PreOrder",
  } as const

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    sku: input.sku,
    brand: { "@type": "Brand", name: input.brand },
    url: absoluteUrl(input.path),
    offers: {
      "@type": "Offer",
      url: absoluteUrl(input.path),
      priceCurrency: input.currency,
      price: input.price,
      availability: availabilityMap[input.availability],
      itemCondition: "https://schema.org/NewCondition",
    },
  }
}

/**
 * faqJsonLd là một hàm để tạo JSON-LD cho faq
 */
export function faqJsonLd(
  faqs: { question: string; answer: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }
}

/**
 * articleJsonLd là một hàm để tạo JSON-LD cho article
 */
export function articleJsonLd(input: {
  title: string
  description: string
  path: string
  datePublished: string
  dateModified?: string
  author: string
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: { "@type": "Organization", name: input.author },
    publisher: { "@type": "Organization", name: siteConfig.legalName },
    inLanguage: siteConfig.language,
  }
}

/**
 * itemListJsonLd là một hàm để tạo JSON-LD cho item list
 */
export function itemListJsonLd(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  }
}
