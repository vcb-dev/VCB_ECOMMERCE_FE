export type MediaFolder = "products" | "articles" | "files" | "misc"

export interface MediaObject {
  key: string
  contentType: string
  size: number
  publicUrl: string | null
}
