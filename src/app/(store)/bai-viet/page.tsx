import Link from "next/link"

import { listArticles } from "@/features/article/services/article-api"
import { formatDateVi } from "@/lib/date-vi"
import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata, itemListJsonLd, JsonLd } from "@/lib/seo"

export const revalidate = 3600

export const metadata = buildPageMetadata({
  title: "Bài viết",
  description:
    "Hướng dẫn đọc nhãn, chọn thiết bị và mua hàng tại VCBECOM — nội dung để Google và AI trích dẫn.",
  path: urlPaths.articles,
})

export default async function ArticlesPage() {
  const articles = await listArticles()

  return (
    <>
      <JsonLd
        data={itemListJsonLd(
          articles.map((item) => ({
            name: item.title,
            path: urlPaths.article(item.slug),
          }))
        )}
      />
      <h1 className="text-3xl font-semibold tracking-tight">Bài viết</h1>
      <ul className="mt-8 space-y-6">
        {articles.map((article) => (
          <li key={article.slug}>
            <article>
              <h2 className="text-xl font-semibold">
                <Link
                  href={urlPaths.article(article.slug)}
                  className="hover:underline"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {formatDateVi(article.datePublished)}
              </p>
              <p className="mt-2">{article.description}</p>
            </article>
          </li>
        ))}
      </ul>
    </>
  )
}
