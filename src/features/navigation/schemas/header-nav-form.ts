import { z } from "zod"

import type {
  HeaderNav,
  NavColumn,
  NavLeafLink,
  NavLinkTarget,
  NavPromoTile,
  NavTopItem,
  NavUtilityBar,
  NavUtilityLink,
} from "@/features/navigation/types/navigation"

/** Same limits as `navigation/rules.rs` in the API. */
export const NAV_LIMITS = {
  items: 10,
  columns: 6,
  groups: 12,
  links: 20,
  promos: 4,
  utilityLinks: 2,
} as const

const PATH = /^\/(?!\/)[^\s\\]*$/
const EXTERNAL = /^https:\/\/[^\s\\/][^\s\\]*$/

const text = z
  .string()
  .trim()
  .min(1, "Không được để trống")
  .max(120, "Tối đa 120 ký tự")
const pathHref = z.string().trim().regex(PATH, "Đường dẫn phải bắt đầu bằng /")
const externalHref = z
  .string()
  .trim()
  .regex(EXTERNAL, "Link phải bắt đầu bằng https://")
const anyHref = z
  .string()
  .trim()
  .refine(
    (value) => PATH.test(value) || EXTERNAL.test(value),
    "Link phải bắt đầu bằng / hoặc https://"
  )
const emptyToUndefined = (value: string) => value || undefined

const textLink = z.object({ label: text, href: anyHref })

const linkTarget = z.discriminatedUnion("target", [
  z.object({ target: z.literal("path"), href: pathHref }),
  z.object({ target: z.literal("external"), href: externalHref }),
  z.object({
    target: z.literal("category"),
    categorySlug: z.string().min(1, "Chọn danh mục"),
  }),
])
const leafLink = z.object({ label: text }).and(linkTarget)

const column = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("groups"),
    title: text,
    groups: z.array(
      z.object({
        heading: text,
        viewAllHref: z.literal("").or(anyHref).transform(emptyToUndefined),
        viewAllLabel: z.literal("").or(text).transform(emptyToUndefined),
        links: z.array(leafLink),
      })
    ),
  }),
  z.object({ kind: z.literal("links"), title: text, links: z.array(leafLink) }),
  z.object({
    kind: z.literal("promos"),
    promos: z.array(
      z.object({
        title: text,
        href: anyHref,
        imageSrc: z.string().min(1, "Tải ảnh lên"),
        imageAlt: text,
      })
    ),
  }),
])

const item = z.discriminatedUnion("kind", [
  z.object({
    id: z.string(),
    label: text,
    kind: z.literal("mega"),
    panel: z.object({
      footerLinks: z.array(textLink),
      columns: z.array(column),
    }),
  }),
  z
    .object({
      id: z.string(),
      label: text,
      kind: z.literal("link"),
      link: linkTarget,
    })
    // The storefront renders `link.label`; staff edit one label only.
    .transform((value) => ({
      ...value,
      link: { ...value.link, label: value.label },
    })),
])

export const headerNavFormSchema = z.object({
  version: z.number(),
  utility: z.object({
    promo: text,
    promoHref: anyHref,
    left: z.array(textLink),
    right: z.array(textLink),
  }),
  items: z.array(item),
}) satisfies z.ZodType<HeaderNav>

// Form values hold the fields of every variant; the schema validates the
// active one and strips the rest, so its output is the API payload.
export interface NavLeafFormValues {
  label: string
  target: NavLinkTarget
  href: string
  categorySlug: string
}

export interface NavGroupFormValues {
  heading: string
  viewAllHref: string
  viewAllLabel: string
  links: NavLeafFormValues[]
}

export interface NavColumnFormValues {
  kind: NavColumn["kind"]
  title: string
  groups: NavGroupFormValues[]
  links: NavLeafFormValues[]
  promos: NavPromoTile[]
}

export interface NavItemFormValues {
  id: string
  label: string
  kind: NavTopItem["kind"]
  link: NavLeafFormValues
  panel: { footerLinks: NavUtilityLink[]; columns: NavColumnFormValues[] }
}

export interface HeaderNavFormValues {
  version: number
  utility: NavUtilityBar
  items: NavItemFormValues[]
}

export const emptyTextLink = (): NavUtilityLink => ({ label: "", href: "" })

export const emptyPromo = (): NavPromoTile => ({
  title: "",
  href: "",
  imageSrc: "",
  imageAlt: "",
})

export const emptyLeaf = (): NavLeafFormValues => ({
  label: "",
  target: "path",
  href: "",
  categorySlug: "",
})

export const emptyGroup = (): NavGroupFormValues => ({
  heading: "",
  viewAllHref: "",
  viewAllLabel: "",
  links: [],
})

export const emptyColumn = (kind: NavColumn["kind"]): NavColumnFormValues => ({
  kind,
  title: "",
  groups: [],
  links: [],
  promos: [],
})

export const emptyItem = (kind: NavTopItem["kind"]): NavItemFormValues => ({
  id: crypto.randomUUID(),
  label: "",
  kind,
  link: emptyLeaf(),
  panel: { footerLinks: [], columns: [] },
})

const leafToForm = (link: NavLeafLink): NavLeafFormValues => ({
  ...emptyLeaf(),
  ...link,
})

function columnToForm(value: NavColumn): NavColumnFormValues {
  const base = emptyColumn(value.kind)
  if (value.kind === "promos") return { ...base, promos: value.promos }
  if (value.kind === "links") {
    return { ...base, title: value.title, links: value.links.map(leafToForm) }
  }
  return {
    ...base,
    title: value.title,
    groups: value.groups.map((group) => ({
      ...emptyGroup(),
      ...group,
      links: group.links.map(leafToForm),
    })),
  }
}

export function headerNavToForm(nav: HeaderNav): HeaderNavFormValues {
  return {
    version: nav.version,
    utility: nav.utility,
    items: nav.items.map((value) => ({
      id: value.id,
      label: value.label,
      kind: value.kind,
      link: value.kind === "link" ? leafToForm(value.link) : emptyLeaf(),
      panel:
        value.kind === "mega"
          ? {
              footerLinks: value.panel.footerLinks,
              columns: value.panel.columns.map(columnToForm),
            }
          : { footerLinks: [], columns: [] },
    })),
  }
}
