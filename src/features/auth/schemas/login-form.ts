import { z } from "zod"

export const loginFormSchema = z.object({
  email: z.string().trim().min(1, "Nhập email").email("Email không hợp lệ"),
  password: z.string().min(1, "Nhập mật khẩu"),
})

export type LoginFormInput = z.input<typeof loginFormSchema>
export type LoginFormValues = z.output<typeof loginFormSchema>

export const loginFormDefaultValues: LoginFormInput = {
  email: "",
  password: "",
}
