"use client"

import { useQuery } from "@tanstack/react-query"
import type { ColumnDef } from "@tanstack/react-table"
import { Pencil, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { DataTable } from "@/components/data-table/data-table"
import { ConfirmDialog } from "@/components/UiCustom/DialogConfirm"
import { ImageLightbox } from "@/components/UiCustom/ImageLightbox"
import { PageHeader } from "@/components/UiCustom/PageHeader"
import { Button } from "@/components/ui/button"
import { urlPaths } from "@/constants/urlPaths"
import { CategoryFormDialog } from "@/features/catalog/components/admin/CategoryFormDialog"
import { useDeleteCategory } from "@/features/catalog/hooks/use-category-mutations"
import { categoriesQueryOptions } from "@/features/catalog/queries/category-query"
import type { CategoryRecord } from "@/features/catalog/types/product"
import { getApiErrorMessage } from "@/lib/get-api-error-message"
import { useAuthStore } from "@/stores/auth-store"

export function CategoryManager() {
  const { data, error, isPending, refetch } = useQuery(categoriesQueryOptions())
  const remove = useDeleteCategory()
  const canWrite = useAuthStore((state) =>
    Boolean(state.user?.permissions.includes("catalog:write"))
  )
  const [editing, setEditing] = useState<CategoryRecord | "new" | null>(null)
  const [deleting, setDeleting] = useState<CategoryRecord | null>(null)

  const columns: ColumnDef<CategoryRecord>[] = [
    {
      header: "Ảnh",
      cell: ({ row }) =>
        row.original.imageUrl ? (
          <ImageLightbox
            src={row.original.imageUrl}
            title={row.original.imageAlt ?? row.original.name}
            sizes="40px"
            className="aspect-[2/3] w-10"
          />
        ) : (
          <span className="text-muted-foreground">Chưa có</span>
        ),
    },
    {
      header: "Tên danh mục",
      cell: ({ row }) => (
        <span className="font-medium">{row.original.name}</span>
      ),
    },
    {
      header: "Trang cửa hàng",
      cell: ({ row }) => (
        <Link
          href={urlPaths.category(row.original.slug)}
          target="_blank"
          className="underline underline-offset-4"
        >
          {urlPaths.category(row.original.slug)}
        </Link>
      ),
    },
    {
      header: "Mô tả",
      cell: ({ row }) => (
        <p className="line-clamp-2 min-w-64 whitespace-normal text-muted-foreground">
          {row.original.description}
        </p>
      ),
    },
    {
      header: "Trang chủ",
      cell: ({ row }) =>
        row.original.homePosition ? (
          `Vị trí ${row.original.homePosition}`
        ) : (
          <span className="text-muted-foreground">Không hiện</span>
        ),
    },
    {
      id: "actions",
      header: () => <span className="sr-only">Thao tác</span>,
      cell: ({ row }) => (
        <div className="flex justify-end gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Sửa ${row.original.name}`}
            disabled={!canWrite}
            onClick={() => setEditing(row.original)}
          >
            <Pencil aria-hidden />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Xóa ${row.original.name}`}
            disabled={!canWrite}
            onClick={() => setDeleting(row.original)}
          >
            <Trash2 aria-hidden />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6 pt-6">
      <PageHeader
        title="Quản lý danh mục"
        description={
          canWrite
            ? "Danh mục mới chỉ hiện trên menu khi bạn thêm link trong Quản lý menu."
            : "Bạn chỉ có quyền xem danh mục."
        }
        actions={
          <Button
            type="button"
            disabled={!canWrite}
            onClick={() => setEditing("new")}
          >
            <Plus aria-hidden /> Thêm danh mục
          </Button>
        }
      />

      {error && !data ? (
        <div className="space-y-3" role="alert">
          <p>{getApiErrorMessage(error, "Không tải được danh mục")}</p>
          <Button
            type="button"
            variant="outline"
            onClick={() => void refetch()}
          >
            Thử lại
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={data ?? []}
          loading={isPending}
        />
      )}

      {editing ? (
        <CategoryFormDialog
          category={editing === "new" ? undefined : editing}
          onClose={() => setEditing(null)}
        />
      ) : null}
      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => {
          if (!open) setDeleting(null)
        }}
        title="Xóa danh mục"
        message={`Xóa "${deleting?.name ?? ""}"? Trang của danh mục này sẽ báo không tìm thấy.`}
        loading={remove.isPending}
        onConfirm={() => {
          if (!deleting) return
          remove.mutate(deleting.slug, { onSettled: () => setDeleting(null) })
        }}
      />
    </div>
  )
}
