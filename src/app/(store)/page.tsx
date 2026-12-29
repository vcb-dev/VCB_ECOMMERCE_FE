import Link from "next/link"

import { ProductCard } from "@/features/catalog/components/ProductCard"
import {
  listCategories,
  listProducts,
} from "@/features/catalog/services/catalog-api"
import { SITE_FAQS } from "@/features/faq/data/site-faqs"
import { siteConfig } from "@/constants/site"
import { urlPaths } from "@/constants/urlPaths"
import {
  JsonLd,
  buildPageMetadata,
  faqJsonLd,
  organizationJsonLd,
  webSiteJsonLd,
} from "@/lib/seo"

export const revalidate = 60

export const metadata = buildPageMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: urlPaths.home,
})

export default async function HomePage() {
  const [products, categories] = await Promise.all([
    listProducts(),
    listCategories(),
  ])

  return (
    <>
      <JsonLd data={[organizationJsonLd(), webSiteJsonLd(), faqJsonLd(SITE_FAQS)]} />
      <section className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight">{siteConfig.name}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{siteConfig.tagline}</p>
        <p className="mt-4 text-base">
          Sản phẩm có giá Việt Nam Đồng, thông số và cách dùng ngay trên trang —
          Google và trợ lý AI đọc cùng nội dung người mua thấy.
        </p>
      </section>

      <section className="mt-12" aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="text-xl font-semibold">
          Danh mục
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={urlPaths.category(category.slug)}
                className="block rounded-xl border border-border p-4 hover:bg-muted/40"
              >
                <h3 className="font-medium">{category.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {category.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="products-heading">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="products-heading" className="text-xl font-semibold">
            Sản phẩm
          </h2>
          <Link href={urlPaths.products} className="text-sm hover:underline">
            Xem tất cả
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-xl font-semibold">
          Câu hỏi thường gặp
        </h2>
        <dl className="mt-4 space-y-4">
          {SITE_FAQS.map((item) => (
            <div key={item.question}>
              <dt className="font-medium">{item.question}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
