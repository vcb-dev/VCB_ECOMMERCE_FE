import { StorePagePlaceholder } from "@/components/storefront/StorePagePlaceholder"
import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata } from "@/lib/seo"

export const metadata = buildPageMetadata({
  title: "Hỏi đáp",
  description: "Câu hỏi thường gặp về VCBECOM.",
  path: urlPaths.faq,
})

export default function FaqPage() {
  return <StorePagePlaceholder title="Hỏi đáp" />
}