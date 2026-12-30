import { urlPaths } from "@/constants/urlPaths"

export type NavLinkTarget = "path" | "category" | "external"

export interface NavUtilityLink {
  label: string
  href: string
}

export interface NavUtilityBar {
  promo: string
  promoHref: string
  left: NavUtilityLink[]
  right: NavUtilityLink[]
}

export interface NavLeafLink {
  label: string
  target: NavLinkTarget
  href?: string
  categorySlug?: string
}

export interface NavLinkGroup {
  heading: string
  viewAllHref?: string
  viewAllLabel?: string
  links: NavLeafLink[]
}

export interface NavPromoTile {
  title: string
  href: string
  imageSrc: string
  imageAlt: string
}

export interface NavColumnGroups {
  kind: "groups"
  title: string
  groups: NavLinkGroup[]
}

export interface NavColumnLinks {
  kind: "links"
  title: string
  links: NavLeafLink[]
}

export interface NavColumnPromos {
  kind: "promos"
  promos: NavPromoTile[]
}

export type NavColumn = NavColumnGroups | NavColumnLinks | NavColumnPromos

export interface NavMegaPanel {
  footerLinks: NavUtilityLink[]
  columns: NavColumn[]
}

export interface NavMegaItem {
  id: string
  label: string
  kind: "mega"
  panel: NavMegaPanel
}

export interface NavSimpleItem {
  id: string
  label: string
  kind: "link"
  link: NavLeafLink
}

export type NavTopItem = NavMegaItem | NavSimpleItem

export interface LuxuryNavSnapshot {
  utility: NavUtilityBar
  items: NavTopItem[]
}

/** Response of GET/PUT /navigation/header. */
export interface HeaderNav extends LuxuryNavSnapshot {
  version: number
}
/**
 * Function để giải quyết đường dẫn của menu
 */
export function resolveNavHref(link: NavLeafLink): string {
  if (link.target === "category" && link.categorySlug) {
    return urlPaths.category(link.categorySlug)
  }
  if (link.target === "external" && link.href) {
    return link.href
  }
  return link.href ?? urlPaths.home
}
