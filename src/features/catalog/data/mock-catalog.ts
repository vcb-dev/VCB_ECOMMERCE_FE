import type { CategoryRecord, ProductRecord } from "@/features/catalog/types/product"

export const MOCK_CATEGORIES: CategoryRecord[] = [
  {
    slug: "cham-soc-suc-khoe",
    name: "Chăm sóc sức khỏe",
    description:
      "Thực phẩm bảo vệ sức khỏe và sản phẩm hỗ trợ giấc ngủ, làm việc, phục hồi hàng ngày.",
  },
  {
    slug: "thiet-bi-gia-dung",
    name: "Thiết bị gia dụng",
    description:
      "Thiết bị nhỏ dùng tại nhà, thông số kỹ thuật rõ, bảo hành minh bạch.",
  },
]

export const MOCK_PRODUCTS: ProductRecord[] = [
  {
    id: "prd_tra_ngu",
    slug: "tra-thao-moc-ngu-ngon",
    name: "Trà thảo mộc ngủ ngon",
    shortDescription:
      "Hỗn hợp cỏ ngọt, hoa cúc và tâm sen, pha túi lọc, dùng buổi tối.",
    description:
      "Trà thảo mộc ngủ ngon là sản phẩm pha sẵn dạng túi lọc. Mỗi túi 2g gồm cỏ ngọt, hoa cúc và tâm sen. Dùng 1 túi với 200ml nước 80–90°C, ủ 5 phút, uống trước khi ngủ 30–60 phút. Không phải thuốc, không thay thế điều trị y khoa.",
    price: 189000,
    compareAtPrice: 220000,
    currency: "VND",
    sku: "VCB-TRA-001",
    brand: "VCBECOM",
    availability: "InStock",
    categorySlug: "cham-soc-suc-khoe",
    specs: [
      { label: "Khối lượng", value: "20 túi × 2g" },
      { label: "Thành phần", value: "Cỏ ngọt, hoa cúc, tâm sen" },
      { label: "Cách pha", value: "200ml nước 80–90°C, ủ 5 phút" },
      { label: "Xuất xứ", value: "Việt Nam" },
    ],
    benefits: [
      "Thành phần ghi rõ trên bao bì, không hương liệu tổng hợp.",
      "Túi lọc đơn, tiện dùng mỗi tối.",
      "Phù hợp người muốn thay nước lọc buổi tối bằng trà thảo mộc.",
    ],
    usage: [
      "Đặt 1 túi vào tách, đổ 200ml nước 80–90°C.",
      "Ủ 5 phút, bỏ túi, uống ấm.",
      "Không dùng cho trẻ em dưới 12 tuổi, phụ nữ mang thai khi chưa hỏi bác sĩ.",
    ],
    faqs: [
      {
        question: "Trà này có caffeine không?",
        answer:
          "Không. Hỗn hợp cỏ ngọt, hoa cúc và tâm sen không chứa caffeine.",
      },
      {
        question: "Uống bao nhiêu túi mỗi ngày?",
        answer: "1 túi vào buổi tối. Không dùng quá 2 túi/ngày.",
      },
    ],
  },
  {
    id: "prd_collagen",
    slug: "vien-uong-collagen-30-vien",
    name: "Viên uống collagen 30 viên",
    shortDescription:
      "Collagen peptide 1000mg/viên, hộp 30 viên, uống sau bữa sáng.",
    description:
      "Viên uống collagen peptide 1000mg mỗi viên, hộp 30 viên. Uống 1 viên sau bữa sáng với nước lọc. Đây là thực phẩm bảo vệ sức khỏe, không phải thuốc, không có tác dụng chữa bệnh.",
    price: 459000,
    currency: "VND",
    sku: "VCB-COL-030",
    brand: "VCBECOM",
    availability: "InStock",
    categorySlug: "cham-soc-suc-khoe",
    specs: [
      { label: "Hàm lượng", value: "1000mg collagen peptide / viên" },
      { label: "Quy cách", value: "Hộp 30 viên" },
      { label: "Hướng dẫn", value: "1 viên/ngày sau bữa sáng" },
      { label: "Bảo quản", value: "Nơi khô, dưới 30°C" },
    ],
    benefits: [
      "Hàm lượng collagen ghi trên nhãn, kiểm tra được khi đối chiếu hộp.",
      "Một viên mỗi ngày, dễ duy trì.",
    ],
    usage: [
      "Uống 1 viên sau bữa sáng với nước lọc.",
      "Không dùng cho người dị ứng thành phần trên nhãn.",
    ],
    faqs: [
      {
        question: "Dùng được cho người ăn chay?",
        answer:
          "Không. Collagen peptide nguồn gốc động vật. Người ăn chay cần sản phẩm khác.",
      },
      {
        question: "Khi nào thấy hiệu quả?",
        answer:
          "Thực phẩm bảo vệ sức khỏe không cam kết thời điểm. Dùng đủ 30 ngày theo hướng dẫn trên hộp.",
      },
    ],
  },
  {
    id: "prd_massage",
    slug: "may-massage-co-vai-gay",
    name: "Máy massage cổ vai gáy",
    shortDescription:
      "Gối massage 6 đầu, nhiệt 42°C, dùng điện 5V, bảo hành 12 tháng.",
    description:
      "Máy massage cổ vai gáy dạng gối, 6 đầu massage, có chế độ nhiệt khoảng 42°C. Nguồn USB 5V. Dùng khi ngồi làm việc 10–15 phút/lần. Không dùng khi đang viêm da vùng cổ, không dùng khi lái xe.",
    price: 790000,
    currency: "VND",
    sku: "VCB-MSG-006",
    brand: "VCBECOM",
    availability: "InStock",
    categorySlug: "thiet-bi-gia-dung",
    specs: [
      { label: "Đầu massage", value: "6 đầu" },
      { label: "Nhiệt", value: "Khoảng 42°C" },
      { label: "Nguồn", value: "USB 5V" },
      { label: "Bảo hành", value: "12 tháng" },
    ],
    benefits: [
      "Dùng tại chỗ làm việc, không cần ổ cắm riêng nếu có USB.",
      "Bảo hành 12 tháng theo hóa đơn.",
    ],
    usage: [
      "Đeo quanh cổ, cắm USB, chọn mức rung.",
      "Mỗi lần 10–15 phút, nghỉ giữa các lần.",
      "Tắt nhiệt nếu da nhạy cảm.",
    ],
    faqs: [
      {
        question: "Dùng được khi đang đau cổ cấp?",
        answer:
          "Không tự ý dùng khi đau cấp, chấn thương hoặc sau phẫu thuật. Hỏi bác sĩ trước.",
      },
      {
        question: "Bảo hành như thế nào?",
        answer:
          "12 tháng lỗi kỹ thuật, đổi tại điểm bán khi còn hóa đơn. Không bảo hành va đập, vào nước.",
      },
    ],
  },
]
