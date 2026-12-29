export const siteConfig = {
  name: "VCBECOM",
  legalName: "VCBECOM",
  tagline: "Thương mại điện tử — thông tin rõ, giá minh bạch",
  description:
    "Cửa hàng VCBECOM: sản phẩm chính hãng, mô tả đầy đủ thông số, giá Việt Nam Đồng.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "vi_VN",
  language: "vi",
  currency: "VND",
  email: "lienhe@vcbecom.vn",
  phone: "1900 0000",
} as const
