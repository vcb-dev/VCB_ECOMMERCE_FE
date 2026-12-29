export interface ArticleRecord {
  slug: string
  title: string
  description: string
  datePublished: string
  dateModified: string
  author: string
  sections: { heading: string; body: string }[]
}

export interface ArticleCard {
  slug: string
  title: string
  description: string
  datePublished: string
}
