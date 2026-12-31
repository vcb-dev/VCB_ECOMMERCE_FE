"use client"

import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { useState } from "react"

import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@/components/ui/table"

import type { DataTableProps } from "./types"
import { DataTablePagination } from "./data-table-pagination"
import { DataTableEmpty } from "./data-table-empty"
import { DataTableSkeleton } from "./data-table-skeleton"

export function DataTable<TData, TValue>({
  title,
  actions,
  classNameTable = "",
  columns,
  data,
  loading,
  pageIndex = 0,
  pageSize = 10,
  pageCount = 1,
  onPageChange,
}: DataTableProps<TData, TValue>) {
  const [localPage, setLocalPage] = useState(0)
  const isServerPaged = onPageChange !== undefined
  const totalPages = isServerPaged
    ? pageCount
    : Math.max(1, Math.ceil(data.length / pageSize))
  // Clamped so deleting the last row of the last page does not leave it empty.
  const currentPage = isServerPaged
    ? pageIndex
    : Math.min(localPage, totalPages - 1)

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: isServerPaged,
    pageCount: totalPages,
    state: { pagination: { pageIndex: currentPage, pageSize } },
    autoResetPageIndex: false,
  })

  if (loading) {
    return <DataTableSkeleton />
  }

  return (
    <div
      className={`space-y-4 rounded-md border border-border bg-card p-6 ${classNameTable}`}
    >
      {title || actions ? (
        <div className="flex items-center justify-between">
          {title && (
            <div>
              <h2 className="text-lg font-bold">{title}</h2>
            </div>
          )}
          {actions}
        </div>
      ) : null}
      <div className={`rounded-md border`}>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="bg-muted/50">
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} className="hover:bg-mist-200">
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow className="hover:bg-muted">
                <TableCell colSpan={columns.length}>
                  <DataTableEmpty />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {(isServerPaged || totalPages > 1) && (
        <DataTablePagination
          pageIndex={currentPage}
          pageCount={totalPages}
          total={isServerPaged ? undefined : data.length}
          onPageChange={onPageChange ?? setLocalPage}
        />
      )}
    </div>
  )
}
