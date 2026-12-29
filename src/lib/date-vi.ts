import { format, isValid, parse } from "date-fns"
import { vi } from "date-fns/locale"

export const VI_DATE_FORMAT = "dd/MM/yyyy"
export const VI_DATETIME_FORMAT = "dd/MM/yyyy HH:mm"
export const ISO_DATE_FORMAT = "yyyy-MM-dd"
export const FORM_DATETIME_FORMAT = "yyyy-MM-dd'T'HH:mm"
export const VI_WEEK_STARTS_ON = 1 as const

export function formatDateVi(input: Date | string): string {
  const date = typeof input === "string" ? new Date(input) : input
  if (!date || !isValid(date)) return ""
  return format(date, VI_DATE_FORMAT, { locale: vi })
}

export function formatDatetimeVi(input: Date | string): string {
  const date = typeof input === "string" ? new Date(input) : input
  if (!date || !isValid(date)) return ""
  return format(date, VI_DATETIME_FORMAT, { locale: vi })
}

export function toIsoDate(date: Date): string {
  return format(date, ISO_DATE_FORMAT)
}

export function parseIsoDate(isoDate: string): Date | undefined {
  const parsed = parse(isoDate, ISO_DATE_FORMAT, new Date())
  return isValid(parsed) ? parsed : undefined
}

export function toFormDatetimeValue(date: Date): string {
  return format(date, FORM_DATETIME_FORMAT)
}

export function parseFormDatetime(value: string): Date | undefined {
  if (!value) return undefined
  const fromForm = parse(value, FORM_DATETIME_FORMAT, new Date())
  if (isValid(fromForm)) return fromForm
  const fromIso = new Date(value)
  return isValid(fromIso) ? fromIso : undefined
}

export function combineDateAndTime(
  date: Date,
  hour: number,
  minute: number
): Date {
  const combined = new Date(date)
  combined.setHours(hour, minute, 0, 0)
  return combined
}

export function splitFormDatetime(value: string): {
  date: Date | undefined
  timeValue: string
} {
  const parsed = parseFormDatetime(value)
  if (!parsed) {
    return { date: undefined, timeValue: "09:00" }
  }
  const hour = String(parsed.getHours()).padStart(2, "0")
  const minute = String(parsed.getMinutes()).padStart(2, "0")
  return { date: parsed, timeValue: `${hour}:${minute}` }
}

export { vi as viLocale }
