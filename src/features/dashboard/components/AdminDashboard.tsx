"use client"

import { useQuery } from "@tanstack/react-query"
import { FileText, FolderTree, Package } from "lucide-react"
import Link from "next/link"

import { PageHeader } from "@/components/UiCustom/PageHeader"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { urlPaths } from "@/constants/urlPaths"
import { contentCountsQueryOptions } from "@/features/dashboard/queries/dashboard-query"
import { headerNavQueryOptions } from "@/features/navigation/queries/navigation-query"
import type { NavTopItem } from "@/features/navigation/types/navigation"
import { getApiErrorMessage } from "@/lib/get-api-error-message"

const STATS = [
  { key: "products", label: "Sản phẩm", icon: Package },
  { key: "categories", label: "Danh mục", icon: FolderTree },
  { key: "articles", label: "Bài viết", icon: FileText },
] as const

function describeItem(item: NavTopItem): string {
  return item.kind === "mega"
    ? `Mega menu, ${item.panel.columns.length} cột`
    : "Link đơn"
}

export function AdminDashboard() {
  const counts = useQuery(contentCountsQueryOptions())
  const nav = useQuery(headerNavQueryOptions())

  return (
    <div className="space-y-6 pt-6">
      <PageHeader
        title="Tổng quan"
        description="Nội dung hiện có trong hệ thống."
      />

      {counts.isError ? (
        <p role="alert" className="text-sm">
          {getApiErrorMessage(counts.error, "Không tải được số liệu")}
        </p>
      ) : (
        <dl className="grid gap-4 sm:grid-cols-3">
          {STATS.map(({ key, label, icon: Icon }) => (
            <Card key={key} className="px-4">
              <dt className="flex items-center justify-between text-muted-foreground">
                {label}
                <Icon className="size-4" aria-hidden />
              </dt>
              <dd className="text-3xl font-semibold tabular-nums">
                {counts.data ? (
                  counts.data[key]
                ) : (
                  <Skeleton className="h-9 w-12" />
                )}
              </dd>
            </Card>
          ))}
        </dl>
      )}

      <Card>
        <CardHeader>
          <CardTitle>
            <h2>Menu cửa hàng</h2>
          </CardTitle>
          <CardDescription>
            Các mục khách đang thấy trên đầu trang.
          </CardDescription>
          <CardAction>
            <Button asChild variant="outline">
              <Link href={urlPaths.adminMenu}>Sửa menu</Link>
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          {nav.isError ? (
            <p role="alert">
              {getApiErrorMessage(nav.error, "Không tải được menu")}
            </p>
          ) : nav.data ? (
            <ul className="divide-y divide-border">
              {nav.data.items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <span className="font-medium">{item.label}</span>
                  <span className="text-muted-foreground">
                    {describeItem(item)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <Skeleton className="h-52 w-full" />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
