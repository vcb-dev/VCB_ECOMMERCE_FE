import { StorePagePlaceholder } from "@/components/storefront/StorePagePlaceholder"
import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata } from "@/lib/seo"

export const metadata = buildPageMetadata({
  title: "Chính sách đổi trả",
  description: "Chính sách đổi trả và vận chuyển VCBECOM.",
  path: urlPaths.returns,
})

export default function ReturnsPage() {
  return <StorePagePlaceholder title="Chính sách đổi trả" />
}