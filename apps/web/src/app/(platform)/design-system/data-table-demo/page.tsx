"use client";

import type { ColumnDef } from "@tanstack/react-table";

import { DataTable } from "@/components/data-table/DataTable";
import { DataTableColumnHeader } from "@/components/data-table/DataTableColumnHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { MoreHorizontal, Eye, Pencil, Download, Trash2 } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Dataset = {
  id: string;
  name: string;
  domain: string;
  records: number;
  status: "Ready" | "Processing" | "Failed";
  updatedAt: string;
};

const datasets: Dataset[] = [
  {
    id: "DS-001",
    name: "Heart Disease Dataset",
    domain: "Cardiology",
    records: 978,
    status: "Ready",
    updatedAt: "2026-12-07",
  },
  {
    id: "DS-002",
    name: "Diabetes Risk Dataset",
    domain: "Endocrinology",
    records: 1200,
    status: "Processing",
    updatedAt: "2026-12-06",
  },
  {
    id: "DS-003",
    name: "Patient Similarity Dataset",
    domain: "Graph Learning",
    records: 2450,
    status: "Ready",
    updatedAt: "2026-12-05",
  },
  {
    id: "DS-004",
    name: "Clinical Trial Dataset",
    domain: "Research",
    records: 560,
    status: "Failed",
    updatedAt: "2026-12-04",
  },
  {
    id: "DS-005",
    name: "Stroke Risk Dataset",
    domain: "Neurology",
    records: 1840,
    status: "Ready",
    updatedAt: "2026-12-03",
  },
  {
    id: "DS-006",
    name: "Renal Health Dataset",
    domain: "Nephrology",
    records: 760,
    status: "Processing",
    updatedAt: "2026-12-02",
  },
  {
    id: "DS-007",
    name: "Liver Disease Dataset",
    domain: "Hepatology",
    records: 920,
    status: "Ready",
    updatedAt: "2026-12-01",
  },
  {
    id: "DS-008",
    name: "Patient Graph Dataset",
    domain: "Graph Learning",
    records: 3100,
    status: "Ready",
    updatedAt: "2026-11-30",
  },
  {
    id: "DS-009",
    name: "Hypertension Dataset",
    domain: "Cardiology",
    records: 1450,
    status: "Failed",
    updatedAt: "2026-11-29",
  },
  {
    id: "DS-010",
    name: "Respiratory Health Dataset",
    domain: "Pulmonology",
    records: 890,
    status: "Ready",
    updatedAt: "2026-11-28",
  },
  {
    id: "DS-011",
    name: "Cancer Research Dataset",
    domain: "Oncology",
    records: 2200,
    status: "Processing",
    updatedAt: "2026-11-27",
  },
];

const statusVariant = {
  Ready: "success",
  Processing: "warning",
  Failed: "destructive",
} as const;

const columns: ColumnDef<Dataset>[] = [
  {
    accessorKey: "id",
    header: "Dataset ID",
    cell: ({ row }) => (
      <span className="font-mono text-xs text-ink-secondary">
        {row.original.id}
      </span>
    ),
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Dataset Name" />
    ),
    cell: ({ row }) => (
      <span className="font-medium text-ink">{row.original.name}</span>
    ),
  },
  {
    accessorKey: "domain",
    header: "Domain",
  },
  {
    accessorKey: "records",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Records" />
    ),
    cell: ({ row }) => (
      <span className="tabular-nums">
        {row.original.records.toLocaleString()}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;

      return <Badge variant={statusVariant[status]}>{status}</Badge>;
    },
  },
  {
    accessorKey: "updatedAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Last Updated" />
    ),
  },
  {
    id: "actions",
    header: () => <div className="text-center">Actions</div>,
    enableSorting: false,
    cell: ({ row }) => (
      <div className="flex justify-center">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="size-8"
              aria-label={`Actions for ${row.original.name}`}
            >
              <MoreHorizontal className="size-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem>
              <Eye className="mr-2 size-4" />
              View Details
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Pencil className="mr-2 size-4" />
              Edit Dataset
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Download className="mr-2 size-4" />
              Download
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem className="text-error focus:text-error">
              <Trash2 className="mr-2 size-4" />
              Delete Dataset
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
  },
  
];

export default function DataTableDemoPage() {
  return (
    <main className="space-y-6 p-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-ink">Reusable DataTable</h1>
        <p className="text-sm text-ink-muted">
          Demonstration of Aayu&apos;s shared data table component using synthetic
          dataset records.
        </p>
      </div>

      <DataTable
        columns={columns}
        data={datasets}
        searchable
        pagination
        sortable
        selectable
        pageSize={5}
        searchPlaceholder="Search datasets..."
        emptyMessage="No datasets found."
        getRowId={(row) => row.id}
        toolbarActions={<Button size="sm">Add Dataset</Button>}
      />
    </main>
  );
}
