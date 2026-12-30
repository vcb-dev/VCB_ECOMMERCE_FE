const API_PATHS = {
  AUTH: {
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    ME: "/auth/me",
    REFRESH: "/auth/refresh",
  },
  catalog: {
    products: "/catalog/products",
    product: (slug: string) => `/catalog/products/${slug}`,
    categories: "/catalog/categories",
    category: (slug: string) => `/catalog/categories/${slug}`,
  },
  articles: {
    list: "/articles",
    detail: (slug: string) => `/articles/${slug}`,
  },
  navigation: {
    header: "/navigation/header",
  },
  media: {
    root: "/media",
    upload: "/media",
  },
} as const

export default API_PATHS
