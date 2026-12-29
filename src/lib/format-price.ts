export function formatPrice(value: number, currency = "VND"): string {
  return value.toLocaleString("vi-VN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  })
}

export function parsePriceInput(raw: string): number {
  const digits = raw.replace(/\D/g, "")
  if (digits === "") return 0
  const parsed = Number(digits)
  return Number.isFinite(parsed) ? parsed : 0
}

export function formatPriceInput(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return ""
  return value.toLocaleString("vi-VN")
}
