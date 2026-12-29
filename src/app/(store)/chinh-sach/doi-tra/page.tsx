import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata } from "@/lib/seo"

export const metadata = buildPageMetadata({
  title: "Chính sách đổi trả",
  description:
    "Đổi trả 7 ngày với hàng còn tem, chưa dùng, còn hóa đơn. Không đổi hàng đã mở seal thực phẩm.",
  path: urlPaths.returns,
})

export default function ReturnsPage() {
  return (
    <article className="max-w-3xl">
      <h1 className="text-3xl font-semibold tracking-tight">
        Chính sách đổi trả
      </h1>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
        <li>Thời hạn: 7 ngày kể từ ngày nhận hàng.</li>
        <li>Điều kiện: còn tem, chưa dùng, còn hóa đơn.</li>
        <li>Không đổi thực phẩm bảo vệ sức khỏe đã mở seal.</li>
        <li>
          Lỗi kỹ thuật thiết bị trong hạn bảo hành: đổi theo hóa đơn, không tính
          phí.
        </li>
      </ul>
    </article>
  )
}
