import { isAxiosError } from "axios"

export function getApiErrorMessage(
  error: unknown,
  fallback = "Đã có lỗi xảy ra"
): string {
  if (isAxiosError(error)) {
    const message = error.response?.data?.message
    if (Array.isArray(message)) return message[0] ?? fallback
    if (typeof message === "string" && message) return message
  }
  if (error instanceof Error && error.message) return error.message
  return fallback
}
