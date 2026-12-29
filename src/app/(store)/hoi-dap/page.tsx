import { SITE_FAQS } from "@/features/faq/data/site-faqs"
import { urlPaths } from "@/constants/urlPaths"
import { JsonLd, buildPageMetadata, faqJsonLd } from "@/lib/seo"

export const metadata = buildPageMetadata({
  title: "Hỏi đáp",
  description:
    "Câu hỏi thường gặp về sản phẩm, đổi trả, hóa đơn VAT và vận chuyển tại VCBECOM.",
  path: urlPaths.faq,
})

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(SITE_FAQS)} />
      <h1 className="text-3xl font-semibold tracking-tight">Hỏi đáp</h1>
      <dl className="mt-8 max-w-3xl space-y-6">
        {SITE_FAQS.map((item) => (
          <div key={item.question}>
            <dt className="text-lg font-medium">{item.question}</dt>
            <dd className="mt-2 text-muted-foreground">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}
