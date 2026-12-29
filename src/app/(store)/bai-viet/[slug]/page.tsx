import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Breadcrumbs } from "@/components/storefront/Breadcrumbs"
import {
  getArticleBySlug,
  listArticleSlugs,
} from "@/features/article/services/article-api"
import { formatDateVi } from "@/lib/date-vi"
import {
  JsonLd,
  articleJsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo"
import { urlPaths } from "@/constants/urlPaths"

export const revalidate = 3600

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await listArticleSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) {
    return buildPageMetadata({
      title: "Không tìm thấy bài viết",
      description: "Bài viết không tồn tại.",
      path: urlPaths.article(slug),
      noIndex: true,
    })
  }

  return buildPageMetadata({
    title: article.title,
    description: article.description,
    path: urlPaths.article(article.slug),
    type: "article",
  })
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()

  const path = urlPaths.article(article.slug)
  const breadcrumbs = [
    { name: "Trang chủ", path: urlPaths.home },
    { name: "Bài viết", path: urlPaths.articles },
    { name: article.title, path },
  ]

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: article.title,
            description: article.description,
            path,
            datePublished: article.datePublished,
            dateModified: article.dateModified,
            author: article.author,
          }),
          breadcrumbJsonLd(breadcrumbs),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <article className="mt-6 max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight">{article.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {formatDateVi(article.datePublished)} · {article.author}
        </p>
        <p className="mt-4 text-lg">{article.description}</p>
        {article.sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="text-xl font-semibold">{section.heading}</h2>
            <p className="mt-3 leading-relaxed">{section.body}</p>
          </section>
        ))}
      </article>
    </>
  )
}
