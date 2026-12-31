"use client"

import { useMutation, useQuery } from "@tanstack/react-query"
import type { ColumnDef } from "@tanstack/react-table"
import { Pencil, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { toast } from "sonner"

import { DataTable } from "@/components/data-table/data-table"
import { SelectField } from "@/components/FieldCustom/SelectField"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ConfirmDialog } from "@/components/UiCustom/DialogConfirm"
import { ImageLightbox } from "@/components/UiCustom/ImageLightbox"
import { PageHeader } from "@/components/UiCustom/PageHeader"
import { urlPaths } from "@/constants/urlPaths"
import { ProductFormDialog } from "@/features/catalog/components/admin/ProductFormDialog"
import { AVAILABILITY_LABELS } from "@/features/catalog/constants/availability"
import { useDeleteProduct } from "@/features/catalog/hooks/use-product-mutations"
import { categoriesQueryOptions } from "@/features/catalog/queries/category-query"
import { productsQueryOptions } from "@/features/catalog/queries/product-query"
import { fetchProduct } from "@/features/catalog/services/product-admin-api"
import type {
  ProductCard,
  ProductDetail,
} from "@/features/catalog/types/product"
import { formatPrice } from "@/lib/format-price"
import { getApiErrorMessage } from "@/lib/get-api-error-message"
import { slugify } from "@/lib/slugify"
import { useAuthStore } from "@/stores/auth-store"

const AVAILABILITY_OPTIONS = Object.entries(AVAILABILITY_LABELS).map(
  ([value, label]) => ({ value, label })
)

// Component quản lý sản phẩm
export function ProductManager() {
  const { data, error, isPending, refetch } = useQuery(productsQueryOptions())
  const { data: categories = [] } = useQuery(categoriesQueryOptions())
  const remove = useDeleteProduct()
  const canWrite = useAuthStore((state) =>
    Boolean(state.user?.permissions.includes("catalog:write"))
  )
  const [search, setSearch] = useState("")
  const [categorySlug, setCategorySlug] = useState("")
  const [availability, setAvailability] = useState("")
  const [editing, setEditing] = useState<ProductDetail | "new" | null>(null)
  const [deleting, setDeleting] = useState<ProductCard | null>(null)
  // Not a cached query: the form must never start from an old copy.
  const open = useMutation({
    mutationFn: fetchProduct,
    onSuccess: setEditing,
    onError: (err) => {
      toast.error(getApiErrorMessage(err, "Không mở được sản phẩm"))
    },
  })

  // Slugs ignore case and Vietnamese accents, so "nhan" finds "Nhẫn".
  const term = slugify(search)
  const products = (data ?? []).filter(
    (item) =>
      (!categorySlug || item.categorySlug === categorySlug) &&
      (!availability || item.availability === availability) &&
      (slugify(item.name).includes(term) || slugify(item.sku).includes(term))
  )

  const columns: ColumnDef<ProductCard>[] = [
    {
      header: "Ảnh",
      cell: ({ row }) =>
        row.original.image ? (
          <ImageLightbox
            src={row.original.image.url}
            title={row.original.image.alt}
            sizes="48px"
            className="aspect-square w-12"
          />
        ) : (
          <span className="text-muted-foreground">Chưa có</span>
        ),
    },
    {
      header: "Tên sản phẩm",
      cell: ({ row }) => (
        <div className="min-w-48 whitespace-normal">
          <Link
            href={urlPaths.product(row.original.slug)}
            target="_blank"
            className="font-medium underline underline-offset-4"
          >
            {row.original.name}
          </Link>
          <p className="text-xs text-muted-foreground">{row.original.sku}</p>
        </div>
      ),
    },
    {
      header: "Danh mục",
      cell: ({ row }) => row.original.categoryName,
    },
    {
      header: "Giá bán",
      cell: ({ row }) => (
        <span className="tabular-nums">
          {formatPrice(row.original.price, row.original.currency)}
        </span>
      ),
    },
    {
      header: "Tình trạng",
      cell: ({ row }) => AVAILABILITY_LABELS[row.original.availability],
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
            disabled={!canWrite || open.isPending}
            onClick={() => open.mutate(row.original.slug)}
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
        title="Quản lý sản phẩm"
        description={
          canWrite
            ? "Sản phẩm lưu xong sẽ hiện ngay trên cửa hàng."
            : "Bạn chỉ có quyền xem sản phẩm."
        }
        actions={
          <Button
            type="button"
            disabled={!canWrite}
            onClick={() => setEditing("new")}
          >
            <Plus aria-hidden /> Thêm sản phẩm
          </Button>
        }
      />

      {error && !data ? (
        <div className="space-y-3" role="alert">
          <p>{getApiErrorMessage(error, "Không tải được sản phẩm")}</p>
          <Button
            type="button"
            variant="outline"
            onClick={() => void refetch()}
          >
            Thử lại
          </Button>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="product-search">Tìm kiếm</Label>
              <Input
                id="product-search"
                type="search"
                placeholder="Tên hoặc mã SKU"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="product-category">Danh mục</Label>
              <SelectField
                id="product-category"
                value={categorySlug}
                onChange={setCategorySlug}
                emptyLabel="Tất cả danh mục"
                options={categories.map((category) => ({
                  value: category.slug,
                  label: category.name,
                }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="product-availability">Tình trạng</Label>
              <SelectField
                id="product-availability"
                value={availability}
                onChange={setAvailability}
                emptyLabel="Tất cả tình trạng"
                options={AVAILABILITY_OPTIONS}
              />
            </div>
          </div>
          {data ? (
            <p className="text-sm text-muted-foreground" role="status">
              Hiện {products.length}/{data.length} sản phẩm
            </p>
          ) : null}
          <DataTable columns={columns} data={products} loading={isPending} />
        </>
      )}

      {editing ? (
        <ProductFormDialog
          product={editing === "new" ? undefined : editing}
          onClose={() => setEditing(null)}
        />
      ) : null}
      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) setDeleting(null)
        }}
        title="Xóa sản phẩm"
        message={`Xóa "${deleting?.name ?? ""}"? Trang sản phẩm sẽ báo không tìm thấy. Nếu chỉ tạm hết, hãy đổi tình trạng sang Hết hàng.`}
        loading={remove.isPending}
        onConfirm={() => {
          if (!deleting) return
          remove.mutate(deleting.slug, { onSettled: () => setDeleting(null) })
        }}
      />
    </div>
  )
}
