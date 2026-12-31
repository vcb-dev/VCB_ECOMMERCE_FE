import { Breadcrumbs } from "@/components/storefront/Breadcrumbs"
import { siteConfig } from "@/constants/site"
import { urlPaths } from "@/constants/urlPaths"
import { ProductGrid } from "@/features/catalog/components/ProductGrid"
import { listProducts } from "@/features/catalog/services/catalog-api"
import {
  JsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
  itemListJsonLd,
} from "@/lib/seo"

const INTRO = `Tất cả sản phẩm tại ${siteConfig.name}, kèm giá bán, tình trạng hàng và thông số chi tiết.`

const BREADCRUMBS = [
  { name: "Trang chủ", path: urlPaths.home },
  { name: "Sản phẩm", path: urlPaths.products },
]

export const revalidate = 60

export const metadata = buildPageMetadata({
  title: "Tất cả sản phẩm",
  description: INTRO,
  path: urlPaths.products,
})

export default async function ProductsPage() {
  const products = await listProducts()

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 lg:px-8">
      <JsonLd
        data={[
          breadcrumbJsonLd(BREADCRUMBS),
          itemListJsonLd(
            products.map((product) => ({
              name: product.name,
              path: urlPaths.product(product.slug),
            }))
          ),
        ]}
      />
      <Breadcrumbs items={BREADCRUMBS} />
      <h1 className="mt-6 text-2xl font-semibold tracking-tight">
        Tất cả sản phẩm
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
        {INTRO}
      </p>
      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <p className="mt-8">Cửa hàng chưa có sản phẩm.</p>
      )}
    </div>
  )
}
