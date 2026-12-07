"use client";

import { useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
  type RowSelectionState,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { DataTableToolbar } from "./DataTableToolbar";
import { DataTablePagination } from "./DataTablePagination";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];

  searchable?: boolean;
  pagination?: boolean;
  selectable?: boolean;
  sortable?: boolean;

  pageSize?: number;
  pageSizeOptions?: number[];

  searchPlaceholder?: string;
  emptyMessage?: string;
  loading?: boolean;

  toolbarActions?: React.ReactNode;
  className?: string;

  getRowId?: (row: TData, index: number) => string;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  searchable = true,
  pagination = true,
  selectable = false,
  sortable = true,
  pageSize = 10,
  pageSizeOptions = [10, 20, 50, 100],
  searchPlaceholder = "Search records...",
  emptyMessage = "No records found.",
  loading = false,
  toolbarActions,
  className,
  getRowId,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  // TanStack Table returns a mutable table instance that React Compiler cannot safely memoize.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    getRowId,
    enableSorting: sortable,
    enableRowSelection: selectable,

    state: {
      sorting,
      globalFilter,
      rowSelection,
    },

    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,

    initialState: {
      pagination: {
        pageSize,
      },
    },

    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className={cn("w-full space-y-3", className)}>
      {(searchable || toolbarActions) && (
        <DataTableToolbar
          searchValue={globalFilter}
          onSearchChange={setGlobalFilter}
          searchPlaceholder={searchPlaceholder}
        >
          {toolbarActions}
        </DataTableToolbar>
      )}

      <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface shadow-card">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {selectable && (
                  <TableHead className="w-10">
                    <input
                      type="checkbox"
                      checked={table.getIsAllPageRowsSelected()}
                      ref={(element) => {
                        if (element) {
                          element.indeterminate =
                            table.getIsSomePageRowsSelected() &&
                            !table.getIsAllPageRowsSelected();
                        }
                      }}
                      onChange={table.getToggleAllPageRowsSelectedHandler()}
                      aria-label="Select all rows on this page"
                      className="size-4 accent-primary"
                    />
                  </TableHead>
                )}

                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={
                    table.getVisibleLeafColumns().length + (selectable ? 1 : 0)
                  }
                  className="h-32 text-center text-ink-muted"
                >
                  Loading records...
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                >
                  {selectable && (
                    <TableCell className="w-10">
                      <input
                        type="checkbox"
                        checked={row.getIsSelected()}
                        onChange={row.getToggleSelectedHandler()}
                        aria-label={`Select row ${row.id}`}
                        className="size-4 accent-primary"
                      />
                    </TableCell>
                  )}

                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={
                    table.getVisibleLeafColumns().length + (selectable ? 1 : 0)
                  }
                  className="h-32 text-center"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-ink">
                      {emptyMessage}
                    </p>
                    <p className="text-xs text-ink-muted">
                      Try adjusting your search or filters.
                    </p>
                  </div>

                  {globalFilter && (
                    <Button
                      variant="link"
                      size="sm"
                      onClick={() => setGlobalFilter("")}
                    >
                      Clear search
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {pagination && !loading && (
          <DataTablePagination
            table={table}
            pageSizeOptions={pageSizeOptions}
          />
        )}
      </div>
    </div>
  );
}
