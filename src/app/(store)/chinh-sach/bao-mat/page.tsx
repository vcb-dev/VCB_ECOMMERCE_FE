import { StorePagePlaceholder } from "@/components/storefront/StorePagePlaceholder"
import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata } from "@/lib/seo"

export const metadata = buildPageMetadata({
  title: "Chính sách bảo mật",
  description: "Chính sách bảo mật thông tin VCBECOM.",
  path: urlPaths.privacy,
})

export default function PrivacyPage() {
  return <StorePagePlaceholder title="Chính sách bảo mật" />
}