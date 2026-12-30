import { urlPaths } from "@/constants/urlPaths"

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=2400&q=80"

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
