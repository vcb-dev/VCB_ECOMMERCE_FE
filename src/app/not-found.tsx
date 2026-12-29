import Link from "next/link"

import { urlPaths } from "@/constants/urlPaths"

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col justify-center px-4">
      <h1 className="text-2xl font-semibold">Không tìm thấy trang</h1>
      <p className="mt-3 text-muted-foreground">
        Đường dẫn không tồn tại hoặc sản phẩm đã ngừng bán.
      </p>
      <p className="mt-6">
        <Link href={urlPaths.home} className="underline">
          Về trang chủ
        </Link>
      </p>
    </main>
  )
}
