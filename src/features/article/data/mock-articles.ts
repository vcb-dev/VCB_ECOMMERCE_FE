import type { ArticleRecord } from "@/features/article/types/article"

export const MOCK_ARTICLES: ArticleRecord[] = [
  {
    slug: "cach-doc-nhan-thuc-pham-bao-ve-suc-khoe",
    title: "Cách đọc nhãn thực phẩm bảo vệ sức khỏe",
    description:
      "Đối chiếu tên thành phần, hàm lượng mỗi viên, đối tượng dùng và cảnh báo trên nhãn trước khi mua.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    author: "VCBECOM",
    sections: [
      {
        heading: "Ba dòng bắt buộc trên nhãn",
        body: "Tên thành phần (ví dụ collagen peptide), hàm lượng mỗi viên hoặc mỗi lần dùng, và đối tượng không dùng. Thiếu một trong ba dòng thì không đủ thông tin để so sánh sản phẩm.",
      },
      {
        heading: "Thực phẩm bảo vệ sức khỏe không phải thuốc",
        body: "Nhãn hợp lệ ghi rõ không có tác dụng chữa bệnh. Nếu quảng cáo chữa bệnh, đó không phải mô tả đúng loại hàng này.",
      },
      {
        heading: "Khi nào hỏi bác sĩ",
        body: "Đang mang thai, cho con bú, đang dùng thuốc kê đơn, hoặc có bệnh mạn tính — hỏi bác sĩ trước khi dùng, kể cả sản phẩm không kê đơn.",
      },
    ],
  },
  {
    slug: "mua-thiet-bi-gia-dung-can-xem-gi",
    title: "Mua thiết bị gia dụng nhỏ: cần xem nguồn điện và bảo hành",
    description:
      "Kiểm tra điện áp, thời gian dùng mỗi lần, điều kiện bảo hành và hóa đơn trước khi đặt mua.",
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    author: "VCBECOM",
    sections: [
      {
        heading: "Nguồn điện",
        body: "Ghi rõ 5V USB hay 220V. Thiết bị USB dùng được trên laptop; thiết bị 220V cần ổ cắm và không dùng ngoài trời ướt.",
      },
      {
        heading: "Bảo hành",
        body: "Thời hạn (ví dụ 12 tháng), lỗi được đổi, và trường hợp từ chối (va đập, vào nước). Giữ hóa đơn điện tử.",
      },
    ],
  },
]
