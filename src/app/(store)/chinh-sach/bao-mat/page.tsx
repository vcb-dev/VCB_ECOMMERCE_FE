import { siteConfig } from "@/constants/site"
import { urlPaths } from "@/constants/urlPaths"
import { buildPageMetadata } from "@/lib/seo"

export const metadata = buildPageMetadata({
  title: "Chính sách bảo mật",
  description:
    "VCBECOM thu thập email đơn hàng, không bán dữ liệu khách. Cookie đăng nhập HttpOnly.",
  path: urlPaths.privacy,
})

export default function PrivacyPage() {
  return (
    <article className="max-w-3xl">
      <h1 className="text-3xl font-semibold tracking-tight">
        Chính sách bảo mật
      </h1>
      <p className="mt-4 leading-relaxed">
        {siteConfig.name} thu thập họ tên, email, số điện thoại và địa chỉ giao
        hàng khi đặt hàng. Dữ liệu dùng để giao hàng và hỗ trợ, không bán cho bên
        thứ ba.
      </p>
      <h2 className="mt-8 text-xl font-semibold">Cookie đăng nhập</h2>
      <p className="mt-3 leading-relaxed">
        Phiên đăng nhập dùng cookie HttpOnly. Trình duyệt gửi cookie kèm yêu cầu
        tới API; JavaScript không đọc được token.
      </p>
      <h2 className="mt-8 text-xl font-semibold">Liên hệ</h2>
      <p className="mt-3">
        Yêu cầu xem hoặc xóa dữ liệu: {siteConfig.email}.
      </p>
    </article>
  )
}
