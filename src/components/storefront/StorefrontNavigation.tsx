import { LuxuryNavigation } from "@/features/navigation/components/LuxuryNavigation"
import { DISPLAY_FONT_CLASS } from "@/features/navigation/constants/display-font"
import { getHeaderNav } from "@/features/navigation/services/navigation-api"

export async function StorefrontNavigation() {
  const nav = await getHeaderNav()
  return <LuxuryNavigation nav={nav} displayFontClass={DISPLAY_FONT_CLASS} />
}
