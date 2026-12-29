import { ProductCard } from "@/features/catalog/components/ProductCard"
import { listProducts } from "@/features/catalog/services/catalog-api"
import { urlPaths } from "@/constants/urlPaths"
import {
  JsonLd,
  buildPageMetadata,
  itemListJsonLd,
} from "@/lib/seo"

export const revalidate = 60

export const metadata = buildPageMetadata({
  title: "Sản phẩm",
  description:
    "Danh sách sản phẩm VCBECOM: giá Việt Nam Đồng, thông số và mô tả đầy đủ trên từng trang.",
  path: urlPaths.products,
})

export default async function ProductsPage() {
  const products = await listProducts()

  return (
    <>
      <JsonLd
        data={itemListJsonLd(
          products.map((item) => ({
            name: item.name,
            path: urlPaths.product(item.slug),
          }))
        )}
      />
      <h1 className="text-3xl font-semibold tracking-tight">Sản phẩm</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Mỗi sản phẩm có giá, SKU, thành phần hoặc thông số kỹ thuật trên trang
        chi tiết. Nội dung dưới đây nằm trong HTML để Google và AI đọc được.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </>
  )
}
