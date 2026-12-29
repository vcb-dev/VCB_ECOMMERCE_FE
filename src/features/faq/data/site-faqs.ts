export interface SiteFaq {
  question: string
  answer: string
}

export const SITE_FAQS: SiteFaq[] = [
  {
    question: "VCBECOM bán gì?",
    answer:
      "Cửa hàng bán sản phẩm chăm sóc sức khỏe và thiết bị gia dụng nhỏ. Mỗi sản phẩm có giá VND, thông số, cách dùng và câu hỏi thường gặp trên trang sản phẩm.",
  },
  {
    question: "Phí vận chuyển tính thế nào?",
    answer:
      "Phí hiển thị khi đặt hàng theo địa chỉ nhận. Nội dung này sẽ gắn API vận chuyển khi backend sẵn sàng.",
  },
  {
    question: "Đổi trả trong bao lâu?",
    answer:
      "Đổi trả 7 ngày với hàng còn nguyên tem, chưa dùng, còn hóa đơn. Chi tiết tại trang chính sách đổi trả.",
  },
  {
    question: "Hóa đơn VAT?",
    answer:
      "Xuất hóa đơn khi khách cung cấp mã số thuế lúc đặt hàng. Liên hệ email trên trang liên hệ của cửa hàng.",
  },
]
