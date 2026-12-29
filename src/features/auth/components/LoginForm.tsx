"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"

import { FormInput } from "@/components/FieldCustom/FormInput"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { siteConfig } from "@/constants/site"
import { urlPaths } from "@/constants/urlPaths"
import {
  loginFormDefaultValues,
  loginFormSchema,
  type LoginFormValues,
} from "@/features/auth/schemas/login-form"
import { getApiErrorMessage } from "@/lib/get-api-error-message"
import { queryClient } from "@/lib/query-client"
import { authKeys } from "@/queries/auth-query"
import { login } from "@/services/authService"
import { useAuthStore } from "@/stores/auth-store"

export function LoginForm() {
  const router = useRouter()
  const setAuth = useAuthStore((state) => state.setAuth)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: loginFormDefaultValues,
  })

  async function onSubmit(values: LoginFormValues) {
    setError(null)
    try {
      const { user } = await login(values)
      setAuth(user)
      queryClient.setQueryData(authKeys.me(), user)
      router.replace(urlPaths.admin)
    } catch (err) {
      setError(getApiErrorMessage(err, "Đăng nhập thất bại, vui lòng thử lại"))
    }
  }

  const isSubmitting = form.formState.isSubmitting

  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-sm">
      <h1 className="text-center text-xl font-semibold">{siteConfig.name}</h1>
      <p className="mt-1 text-center text-sm text-muted-foreground">
        Đăng nhập quản trị
      </p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <FormInput
            control={form.control}
            name="email"
            label="Email"
            type="email"
            placeholder="admin@vcbecom.vn"
          />
          <FormInput
            control={form.control}
            name="password"
            label="Mật khẩu"
            type="password"
          />
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              "Đăng nhập"
            )}
          </Button>
        </form>
      </Form>
    </div>
  )
}
