import { siteConfig } from "@/constants/site"
import { urlPaths } from "@/constants/urlPaths"
import { HomeCategories } from "@/features/catalog/components/HomeCategories"
import { HeroCampaign } from "@/features/navigation/components/HeroCampaign"
import { DISPLAY_FONT_CLASS } from "@/features/navigation/constants/display-font"
import {
  JsonLd,
  buildPageMetadata,
  organizationJsonLd,
  webSiteJsonLd,
} from "@/lib/seo"

export const revalidate = 60

export const metadata = buildPageMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: urlPaths.home,
})

export default function HomePage() {
  return (
    <>
      <JsonLd data={[organizationJsonLd(), webSiteJsonLd()]} />
      <div className="relative isolate min-h-[100svh] bg-black">
        <HeroCampaign displayFontClass={DISPLAY_FONT_CLASS} />
      </div>
      <HomeCategories />
    </>
  )
}
