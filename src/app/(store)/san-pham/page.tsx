import { StorePagePlaceholder } from "@/components/storefront/StorePagePlaceholder"
import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata } from "@/lib/seo"

export const metadata = buildPageMetadata({
  title: "Sản phẩm",
  description: "Danh sách sản phẩm VCBECOM.",
  path: urlPaths.products,
})

export default function ProductsPage() {
  return <StorePagePlaceholder title="Sản phẩm" />
}