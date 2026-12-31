import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"

import { Breadcrumbs } from "@/components/storefront/Breadcrumbs"
import { urlPaths } from "@/constants/urlPaths"
import { ProductJsonLd } from "@/features/catalog/components/ProductJsonLd"
import { AVAILABILITY_LABELS } from "@/features/catalog/constants/availability"
import {
  getProductBySlug,
  listProductSlugs,
} from "@/features/catalog/services/catalog-api"
import { formatPrice } from "@/lib/format-price"
import { buildPageMetadata } from "@/lib/seo"

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

const H2_CLASS = "text-lg font-semibold tracking-tight"

export const revalidate = 60

export async function generateStaticParams() {
  const slugs = await listProductSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()
  return buildPageMetadata({
    title: product.name,
    description: product.shortDescription,
    path: urlPaths.product(slug),
    image: product.images[0]?.url,
  })
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()
  const [mainImage, ...otherImages] = product.images

  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-10 lg:px-8">
      <ProductJsonLd product={product} />
      <Breadcrumbs items={product.breadcrumbs} />
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-2">
        {mainImage ? (
          <div className="grid grid-cols-2 gap-2">
            <div className="relative col-span-2 aspect-square bg-muted">
              <Image
                src={mainImage.url}
                alt={mainImage.alt}
                fill
                priority
                sizes="(min-width: 1152px) 528px, (min-width: 1024px) 50vw, 100vw"
                className="object-contain"
              />
            </div>
            {otherImages.map((image) => (
              <div key={image.url} className="relative aspect-square bg-muted">
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1152px) 264px, (min-width: 1024px) 25vw, 50vw"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        ) : null}

        <div>
          <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl">
            {product.name}
          </h1>
          <p className="mt-3 text-xl font-semibold">
            {formatPrice(product.price, product.currency)}
            {product.compareAtPrice ? (
              <s className="ml-3 text-base font-normal text-muted-foreground">
                <span className="sr-only">Giá cũ </span>
                {formatPrice(product.compareAtPrice, product.currency)}
              </s>
            ) : null}
          </p>
          <p className="mt-4 leading-relaxed">{product.shortDescription}</p>
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
            <dt className="text-muted-foreground">Tình trạng</dt>
            <dd>{AVAILABILITY_LABELS[product.availability]}</dd>
            <dt className="text-muted-foreground">Thương hiệu</dt>
            <dd>{product.brand}</dd>
            <dt className="text-muted-foreground">SKU</dt>
            <dd>{product.sku}</dd>
          </dl>
          {product.benefits.length > 0 ? (
            <section className="mt-8">
              <h2 className={H2_CLASS}>Điểm nổi bật</h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 leading-relaxed">
                {product.benefits.map((line, index) => (
                  <li key={index}>{line}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </div>

      <div className="mt-12 max-w-3xl space-y-10">
        <section>
          <h2 className={H2_CLASS}>Mô tả sản phẩm</h2>
          <p className="mt-3 leading-relaxed whitespace-pre-line">
            {product.description}
          </p>
        </section>
        {product.specs.length > 0 ? (
          <section>
            <h2 className={H2_CLASS}>Thông số</h2>
            <table className="mt-3 w-full text-left text-sm">
              <tbody>
                {product.specs.map((spec, index) => (
                  <tr key={index} className="border-b border-border">
                    <th
                      scope="row"
                      className="w-1/3 py-3 pr-4 align-top font-normal text-muted-foreground"
                    >
                      {spec.label}
                    </th>
                    <td className="py-3 wrap-anywhere">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ) : null}
        {product.usage.length > 0 ? (
          <section>
            <h2 className={H2_CLASS}>Cách dùng và bảo quản</h2>
            <ol className="mt-3 list-decimal space-y-1 pl-5 leading-relaxed">
              {product.usage.map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ol>
          </section>
        ) : null}
        {product.faqs.length > 0 ? (
          <section>
            <h2 className={H2_CLASS}>Câu hỏi thường gặp</h2>
            {product.faqs.map((faq, index) => (
              <div key={index} className="mt-4">
                <h3 className="font-medium">{faq.question}</h3>
                <p className="mt-1 leading-relaxed whitespace-pre-line text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            ))}
          </section>
        ) : null}
      </div>
    </article>
  )
}
