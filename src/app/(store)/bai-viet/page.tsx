import { StorePagePlaceholder } from "@/components/storefront/StorePagePlaceholder"
import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata } from "@/lib/seo"

export const metadata = buildPageMetadata({
  title: "Bài viết",
  description: "Bài viết và tin tức VCBECOM.",
  path: urlPaths.articles,
})

export default function ArticlesPage() {
  return <StorePagePlaceholder title="Bài viết" />
}