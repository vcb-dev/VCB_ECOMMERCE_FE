export const urlPaths = {
  home: "/",
  products: "/san-pham",
  product: (slug: string) => `/san-pham/${slug}`,
  category: (slug: string) => `/danh-muc/${slug}`,
  articles: "/bai-viet",
  article: (slug: string) => `/bai-viet/${slug}`,
  faq: "/hoi-dap",
  about: "/ve-chung-toi",
  privacy: "/chinh-sach/bao-mat",
  returns: "/chinh-sach/doi-tra",
  login: "/login",
  admin: "/admin",
} as const
