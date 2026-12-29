import { siteConfig } from "@/constants/site"
import { urlPaths } from "@/constants/urlPaths"
import { JsonLd, buildPageMetadata, organizationJsonLd } from "@/lib/seo"

export const metadata = buildPageMetadata({
  title: "Về chúng tôi",
  description: `VCBECOM là cửa hàng thương mại điện tử. Liên hệ ${siteConfig.email}. Đổi tên thương hiệu trong site.ts.`,
  path: urlPaths.about,
})

export default function AboutPage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <article className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight">Về chúng tôi</h1>
        <p className="mt-4 leading-relaxed">
          {siteConfig.legalName} vận hành cửa hàng trực tuyến tại Việt Nam. Sản
          phẩm công khai giá bằng {siteConfig.currency}, kèm thông số, cách dùng
          và câu hỏi thường gặp trên từng trang — để người mua, Google và trợ lý
          AI đọc cùng một nguồn.
        </p>
        <h2 className="mt-8 text-xl font-semibold">Liên hệ</h2>
        <p className="mt-3">
          Email: {siteConfig.email}
          <br />
          Điện thoại: {siteConfig.phone}
        </p>
        <p className="mt-6 text-sm text-muted-foreground">
          Thông tin pháp lý và thương hiệu cập nhật khi đăng ký doanh nghiệp.
        </p>
      </article>
    </>
  )
}
