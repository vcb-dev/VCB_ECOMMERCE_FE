import { StorePagePlaceholder } from "@/components/storefront/StorePagePlaceholder"
import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata } from "@/lib/seo"

export const metadata = buildPageMetadata({
  title: "Về chúng tôi",
  description: "Giới thiệu VCBECOM.",
  path: urlPaths.about,
})

export default function AboutPage() {
  return <StorePagePlaceholder title="Về chúng tôi" />
}