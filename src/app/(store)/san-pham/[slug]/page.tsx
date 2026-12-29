import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Breadcrumbs } from "@/components/storefront/Breadcrumbs"
import { ProductJsonLd } from "@/features/catalog/components/ProductJsonLd"
import {
  getProductBySlug,
  listProductSlugs,
} from "@/features/catalog/services/catalog-api"
import { formatPrice } from "@/lib/format-price"
import { buildPageMetadata } from "@/lib/seo"
import { urlPaths } from "@/constants/urlPaths"

export const revalidate = 60

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await listProductSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) {
    return buildPageMetadata({
      title: "Không tìm thấy sản phẩm",
      description: "Sản phẩm không tồn tại.",
      path: urlPaths.product(slug),
      noIndex: true,
    })
  }

  return buildPageMetadata({
    title: product.name,
    description: product.shortDescription,
    path: urlPaths.product(product.slug),
  })
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()

  const availabilityLabel =
    product.availability === "InStock"
      ? "Còn hàng"
      : product.availability === "PreOrder"
        ? "Đặt trước"
        : "Hết hàng"

  return (
    <>
      <ProductJsonLd product={product} />
      <Breadcrumbs items={product.breadcrumbs} />
      <article className="mt-6">
        <p className="text-sm text-muted-foreground">{product.categoryName}</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          {product.name}
        </h1>
        <p className="mt-3 text-lg">{product.shortDescription}</p>
        <p className="mt-4 text-2xl font-semibold">
          {formatPrice(product.price, product.currency)}
          {product.compareAtPrice ? (
            <span className="ml-2 text-base font-normal text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice, product.currency)}
            </span>
          ) : null}
        </p>
        <p className="mt-2 text-sm">
          SKU {product.sku} · {availabilityLabel} · Thương hiệu {product.brand}
        </p>

        <section className="mt-8" aria-labelledby="desc-heading">
          <h2 id="desc-heading" className="text-xl font-semibold">
            Mô tả
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed">{product.description}</p>
        </section>

        <section className="mt-8" aria-labelledby="specs-heading">
          <h2 id="specs-heading" className="text-xl font-semibold">
            Thông số
          </h2>
          <table className="mt-3 w-full max-w-xl text-sm">
            <caption className="sr-only">Thông số kỹ thuật {product.name}</caption>
            <tbody>
              {product.specs.map((spec) => (
                <tr key={spec.label} className="border-b border-border">
                  <th scope="row" className="py-2 pr-4 text-left font-medium">
                    {spec.label}
                  </th>
                  <td className="py-2">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-8" aria-labelledby="benefits-heading">
          <h2 id="benefits-heading" className="text-xl font-semibold">
            Điểm đáng chú ý
          </h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {product.benefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8" aria-labelledby="usage-heading">
          <h2 id="usage-heading" className="text-xl font-semibold">
            Cách dùng
          </h2>
          <ol className="mt-3 list-decimal space-y-1 pl-5">
            {product.usage.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>

        {product.faqs.length > 0 ? (
          <section className="mt-8" aria-labelledby="product-faq-heading">
            <h2 id="product-faq-heading" className="text-xl font-semibold">
              Câu hỏi về sản phẩm
            </h2>
            <dl className="mt-3 space-y-4">
              {product.faqs.map((item) => (
                <div key={item.question}>
                  <dt className="font-medium">{item.question}</dt>
                  <dd className="mt-1 text-muted-foreground">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
      </article>
    </>
  )
}
