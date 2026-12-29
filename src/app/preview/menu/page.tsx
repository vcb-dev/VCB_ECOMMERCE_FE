import { redirect } from "next/navigation"

import { urlPaths } from "@/constants/urlPaths"

export default function PreviewMenuPage() {
  redirect(urlPaths.home)
}