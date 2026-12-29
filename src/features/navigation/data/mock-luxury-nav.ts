import type { LuxuryNavSnapshot } from "@/features/navigation/types/navigation"
import { urlPaths } from "@/constants/urlPaths"

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=2400&q=80"
const PROMO_RING =
  "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"
const PROMO_BRACELET =
  "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"

export const PREVIEW_HERO = {
  imageSrc: HERO_IMAGE,
  imageAlt:
    "Mẫu nữ đeo trang sức vàng và bạc — bộ sưu tập mới VCBECOM",
  eyebrow: "BỘ SƯU TẬP MỚI",
  title: "Ánh vàng & dây chuyền lớp",
  subtitle: "Trang sức nữ — phong cách tối giản",
  ctaLabel: "Mua bộ sưu tập nữ",
  ctaHref: urlPaths.products,
} as const

/** ponytail: static mock; swap for GET /navigation/header when admin ships */
export const MOCK_LUXURY_NAV: LuxuryNavSnapshot = {
  utility: {
    promo: "Miễn phí vận chuyển nhanh trên đơn từ 5 triệu",
    promoHref: urlPaths.returns,
    left: [
      { label: "Việt Nam", href: urlPaths.about },
      { label: "Cửa hàng", href: urlPaths.about },
    ],
    right: [
      { label: "Đặt lịch tư vấn", href: urlPaths.faq },
      { label: "Liên hệ", href: urlPaths.about },
    ],
  },
  items: [
    {
      id: "womens",
      label: "NỮ",
      kind: "mega",
      panel: {
        footerLinks: [
          { label: "Mua theo chiến dịch", href: urlPaths.products },
          { label: "Câu chuyện chế tác", href: urlPaths.articles },
          { label: "Gợi ý phối đồ", href: urlPaths.faq },
        ],
        columns: [
          {
            kind: "groups",
            title: "Danh mục sản phẩm",
            groups: [
              {
                heading: "Vòng tay",
                viewAllHref: urlPaths.category("cham-soc-suc-khoe"),
                viewAllLabel: "Xem tất cả",
                links: [
                  { label: "Vòng dây", target: "path", href: urlPaths.products },
                  { label: "Vòng hạt", target: "path", href: urlPaths.products },
                  { label: "Vòng cứng", target: "path", href: urlPaths.products },
                ],
              },
              {
                heading: "Bông tai",
                viewAllHref: urlPaths.products,
                viewAllLabel: "Xem tất cả",
                links: [
                  { label: "Bông mini", target: "path", href: urlPaths.products },
                  { label: "Bông đính đá", target: "path", href: urlPaths.products },
                  { label: "Bông dài", target: "path", href: urlPaths.products },
                ],
              },
              {
                heading: "Dây chuyền",
                viewAllHref: urlPaths.products,
                viewAllLabel: "Xem tất cả",
                links: [
                  { label: "Mặt dây", target: "path", href: urlPaths.products },
                  { label: "Dây lớp", target: "path", href: urlPaths.products },
                  { label: "Charm", target: "path", href: urlPaths.products },
                ],
              },
              {
                heading: "Nhẫn",
                viewAllHref: urlPaths.products,
                viewAllLabel: "Xem tất cả",
                links: [
                  { label: "Nhẫn trơn", target: "path", href: urlPaths.products },
                  { label: "Nhẫn đính đá", target: "path", href: urlPaths.products },
                  { label: "Nhẫn cặp", target: "path", href: urlPaths.products },
                ],
              },
              {
                heading: "Lắc tay",
                links: [
                  { label: "Lắc hạt", target: "path", href: urlPaths.products },
                  { label: "Lắc charm", target: "path", href: urlPaths.products },
                ],
              },
            ],
          },
          {
            kind: "links",
            title: "Chất liệu",
            links: [
              { label: "Vàng 10K", target: "path", href: urlPaths.products },
              { label: "Vàng 14K", target: "path", href: urlPaths.products },
              { label: "Bạc S925", target: "path", href: urlPaths.products },
              { label: "Vàng hồng", target: "path", href: urlPaths.products },
              { label: "Kim cương", target: "path", href: urlPaths.products },
            ],
          },
          {
            kind: "links",
            title: "Nổi bật",
            links: [
              { label: "Hàng mới", target: "path", href: urlPaths.products },
              { label: "Bán chạy", target: "path", href: urlPaths.products },
              { label: "Bộ sưu tập", target: "path", href: urlPaths.products },
              { label: "Quà tặng", target: "path", href: urlPaths.products },
            ],
          },
          {
            kind: "promos",
            promos: [
              {
                title: "DY MERCER®",
                href: urlPaths.products,
                imageSrc: PROMO_RING,
                imageAlt: "Nhẫn vàng đính đá nhiều màu",
              },
              {
                title: "BỘ SƯU TẬP DÂY",
                href: urlPaths.products,
                imageSrc: PROMO_BRACELET,
                imageAlt: "Vòng tay vàng và bạc xoắn",
              },
            ],
          },
        ],
      },
    },
    {
      id: "mens",
      label: "NAM",
      kind: "mega",
      panel: {
        footerLinks: [
          { label: "Trang sức nam", href: urlPaths.products },
          { label: "Hướng dẫn chọn size", href: urlPaths.faq },
        ],
        columns: [
          {
            kind: "groups",
            title: "Danh mục",
            groups: [
              {
                heading: "Nhẫn",
                viewAllLabel: "Xem tất cả",
                viewAllHref: urlPaths.products,
                links: [
                  { label: "Nhẫn trơn", target: "path", href: urlPaths.products },
                  { label: "Nhẫn khắc", target: "path", href: urlPaths.products },
                ],
              },
              {
                heading: "Dây chuyền",
                viewAllHref: urlPaths.products,
                viewAllLabel: "Xem tất cả",
                links: [
                  { label: "Mặt dây", target: "path", href: urlPaths.products },
                  { label: "Dây bạc", target: "path", href: urlPaths.products },
                ],
              },
            ],
          },
          {
            kind: "links",
            title: "Chất liệu",
            links: [
              { label: "Bạc", target: "path", href: urlPaths.products },
              { label: "Vàng", target: "path", href: urlPaths.products },
            ],
          },
          {
            kind: "promos",
            promos: [
              {
                title: "NAM — MỚI",
                href: urlPaths.products,
                imageSrc: PROMO_RING,
                imageAlt: "Nhẫn nam",
              },
            ],
          },
        ],
      },
    },
    {
      id: "gifts",
      label: "QUÀ TẶNG",
      kind: "link",
      link: { label: "Quà tặng", target: "path", href: urlPaths.products },
    },
    {
      id: "collections",
      label: "BỘ SƯU TẬP",
      kind: "link",
      link: { label: "Bộ sưu tập", target: "path", href: urlPaths.articles },
    },
    {
      id: "wedding",
      label: "WEDDING",
      kind: "link",
      link: { label: "Wedding", target: "path", href: urlPaths.faq },
    },
  ],
}