"use client"

import { Button } from "@/components/ui/button"

interface Props {
  pageIndex: number
  pageCount: number
  /** Rows across all pages; left out when the caller does not know it. */
  total?: number
  onPageChange: (page: number) => void
}

export function DataTablePagination({
  pageIndex,
  pageCount,
  total,
  onPageChange,
}: Props) {
  return (
    <nav aria-label="Phân trang" className="flex justify-end gap-2">
      {total !== undefined && (
        <span className="mr-auto flex items-center text-sm text-muted-foreground">
          {total} kết quả
        </span>
      )}
      <Button
        type="button"
        variant="outline"
        disabled={pageIndex === 0}
        onClick={() => onPageChange(pageIndex - 1)}
      >
        Trang trước
      </Button>

      <span className="flex items-center tabular-nums" role="status">
        {pageIndex + 1} / {pageCount}
      </span>

      <Button
        type="button"
        variant="outline"
        disabled={pageIndex + 1 >= pageCount}
        onClick={() => onPageChange(pageIndex + 1)}
      >
        Trang sau
      </Button>
    </nav>
  )
}
