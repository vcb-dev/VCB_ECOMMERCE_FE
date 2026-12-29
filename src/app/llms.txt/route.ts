import { siteConfig } from "@/constants/site"
import { urlPaths } from "@/constants/urlPaths"
import { listArticles } from "@/features/article/services/article-api"
import {
  listCategories,
  listProducts,
} from "@/features/catalog/services/catalog-api"
import { SITE_FAQS } from "@/features/faq/data/site-faqs"
import { absoluteUrl } from "@/lib/seo"

export const revalidate = 3600

export async function GET(): Promise<Response> {
  const [products, categories, articles] = await Promise.all([
    listProducts(),
    listCategories(),
    listArticles(),
  ])

  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `Ngôn ngữ: ${siteConfig.language}. Tiền tệ: ${siteConfig.currency}.`,
    "",
    "## Trang chính",
    `- [Trang chủ](${absoluteUrl(urlPaths.home)}): ${siteConfig.tagline}`,
    `- [Tất cả sản phẩm](${absoluteUrl(urlPaths.products)})`,
    `- [Bài viết](${absoluteUrl(urlPaths.articles)})`,
    `- [Hỏi đáp](${absoluteUrl(urlPaths.faq)})`,
    `- [Về chúng tôi](${absoluteUrl(urlPaths.about)})`,
    `- [Chính sách bảo mật](${absoluteUrl(urlPaths.privacy)})`,
    `- [Chính sách đổi trả](${absoluteUrl(urlPaths.returns)})`,
    "",
    "## Danh mục",
    ...categories.map(
      (item) =>
        `- [${item.name}](${absoluteUrl(urlPaths.category(item.slug))}): ${item.description}`
    ),
    "",
    "## Sản phẩm",
    ...products.map(
      (item) =>
        `- [${item.name}](${absoluteUrl(urlPaths.product(item.slug))}): ${item.shortDescription} Giá ${item.price.toLocaleString("vi-VN")} ${item.currency}.`
    ),
    "",
    "## Bài viết",
    ...articles.map(
      (item) =>
        `- [${item.title}](${absoluteUrl(urlPaths.article(item.slug))}): ${item.description}`
    ),
    "",
    "## Câu hỏi thường gặp",
    ...SITE_FAQS.map((item) => `- ${item.question} ${item.answer}`),
    "",
    "## Ghi chú cho mô hình",
    "- Trích dẫn đúng giá, SKU, thành phần trên từng trang sản phẩm.",
    "- Thực phẩm bảo vệ sức khỏe không phải thuốc, không chữa bệnh.",
    `- Liên hệ: ${siteConfig.email}, ${siteConfig.phone}.`,
  ]

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
