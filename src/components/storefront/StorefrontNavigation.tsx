import { LuxuryNavigation } from "@/features/navigation/components/LuxuryNavigation"
import { MOCK_LUXURY_NAV } from "@/features/navigation/data/mock-luxury-nav"
import { DISPLAY_FONT_CLASS } from "@/features/navigation/constants/display-font"

export function StorefrontNavigation() {
  return (
    <LuxuryNavigation nav={MOCK_LUXURY_NAV} displayFontClass={DISPLAY_FONT_CLASS} />
  )
}