
"use client";

import {
  useState,
  useMemo,
  useSyncExternalStore,
} from "react";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { FileUp } from "lucide-react";

import type { ColumnDef } from "@tanstack/react-table";

// ================= SHARED UI COMPONENTS =================

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// ================= SHARED DATA TABLE =================

import { DataTable } from "@/components/data-table/DataTable";

// ================= DATASET TYPE =================

type Dataset = {
  id: number;
  name: string;
  type: string;
  records: string;
  features: number | null;
  target: string;
  version: string;
  quality: string;
  status: string;
  project: string;
};

// ================= INITIAL DATASETS =================

const initialDatasets: Dataset[] = [
  {
    id: 1,
    name: "IHD Lifestyle and Symptom Dataset",
    type: "CSV",
    records: "2,000",
    features: 16,
    target: "ihd_status",
    version: "v1.2",
    quality: "94.2%",
    status: "Good",
    project: "IHD Predictive Modelling Study",
  },
  {
    id: 2,
    name: "IHD Validation Holdout Cohort (Synthetic)",
    type: "CSV",
    records: "400",
    features: 16,
    target: "ihd_status",
    version: "v1.0",
    quality: "97.8%",
    status: "Good",
    project: "IHD Predictive Modelling Study",
  },
  {
    id: 3,
    name: "Hypertension Baseline Survey",
    type: "XLSX",
    records: "1,450",
    features: 14,
    target: "htn_risk",
    version: "v1.1",
    quality: "81.5%",
    status: "Needs Review",
    project: "Hypertension Risk Cohort",
  },
];

// ================= DATASET STORAGE =================

const DATASET_STORAGE_KEY = "aayuUploadedDatasets";

function subscribeToDatasets(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("aayu-datasets-updated", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("aayu-datasets-updated", callback);
  };
}

function getDatasetSnapshot(): string | null {
  try {
    return sessionStorage.getItem(DATASET_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerSnapshot(): string | null {
  return null;
}

// ================= QUALITY STATUS COMPONENT =================

function QualityStatus({
  quality,
  status,
}: {
  quality: string;
  status: string;
}) {
  const variant =
    status === "Good"
      ? "success"
      : status === "Needs Review"
        ? "warning"
        : "secondary";

  const textColor =
    status === "Good"
      ? "text-on-success-soft"
      : status === "Needs Review"
        ? "text-on-warning-soft"
        : "text-ink-muted";

  return (
    <div className="flex flex-col items-start gap-1.5">

      <span className={`text-xs font-medium ${textColor}`}>
        {quality}
      </span>

      <Badge variant={variant}>
        {status}
      </Badge>

    </div>
  );
}

// ================= TABLE COLUMN DEFINITIONS =================

const columns: ColumnDef<Dataset>[] = [
  {
    accessorKey: "name",
    header: "Dataset Name",
    enableSorting: false,

    cell: ({ row }) => (
      <div className="min-w-[160px] max-w-[220px] break-words text-sm font-medium text-ink">
        {row.original.name}
      </div>
    ),
  },

  {
    accessorKey: "type",
    header: "Type",
    enableSorting: false,

    cell: ({ row }) => (
      <span className="text-xs text-ink-secondary">
        {row.original.type}
      </span>
    ),
  },

  {
    accessorKey: "records",
    header: "Records",
    enableSorting: false,

    cell: ({ row }) => (
      <span className="whitespace-nowrap text-xs tabular-nums text-ink-secondary">
        {row.original.records}
      </span>
    ),
  },

  {
    accessorKey: "features",
    header: "Features",
    enableSorting: false,

    cell: ({ row }) => (
      <span className="text-xs tabular-nums text-ink-secondary">
        {row.original.features ?? "—"}
      </span>
    ),
  },

  {
    accessorKey: "target",
    header: "Target",
    enableSorting: false,

    cell: ({ row }) => (
      <span className="whitespace-nowrap font-mono text-xs text-primary">
        {row.original.target}
      </span>
    ),
  },

  {
    accessorKey: "version",
    header: "Version",
    enableSorting: false,

    cell: ({ row }) => (
      <span className="whitespace-nowrap font-mono text-xs text-ink-secondary">
        {row.original.version}
      </span>
    ),
  },

  {
    accessorKey: "quality",
    header: "Quality",
    enableSorting: false,

    cell: ({ row }) => (
      <QualityStatus
        quality={row.original.quality}
        status={row.original.status}
      />
    ),
  },

  {
    accessorKey: "project",
    header: "Project",
    enableSorting: false,

    cell: ({ row }) => (
      <div className="min-w-[120px] max-w-[160px] text-xs leading-relaxed text-ink-secondary">
        {row.original.project}
      </div>
    ),
  },

  // ================= DATASET ACTIONS =================

  {
    id: "actions",
    header: "Actions",
    enableSorting: false,
    enableGlobalFilter: false,

    cell: ({ row }) => {
      const dataset = row.original;

      return (
        <div className="flex items-center gap-1 whitespace-nowrap">

          {/* ================= PREVIEW DATASET ================= */}

          <Button
            variant="link"
            size="xs"
            asChild
          >
            <Link
              href={`/data-management/dataset/preview/${dataset.id}`}
            >
              Preview
            </Link>
          </Button>

          {/* ================= ANALYZE DATASET ================= */}

          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => alert(`Analyze: ${dataset.name}`)}
          >
            Analyze
          </Button>

          {/* ================= ARCHIVE DATASET ================= */}

          <Button
            type="button"
            variant="ghost"
            size="xs"
            className="text-ink-muted hover:text-error"
            onClick={() => alert(`Archive: ${dataset.name}`)}
          >
            Archive
          </Button>

        </div>
      );
    },
  },
];

// ================= MAIN PAGE =================

export default function Page() {
  const router = useRouter();

  // ================= FILTER STATE =================

  const [fileType, setFileType] = useState("All");

  const [quality, setQuality] = useState("All");

  // ================= LOAD UPLOADED DATASETS =================

  const savedDatasets = useSyncExternalStore(
    subscribeToDatasets,
    getDatasetSnapshot,
    getServerSnapshot
  );

  const datasets = useMemo<Dataset[]>(() => {
    if (!savedDatasets) {
      return initialDatasets;
    }

    try {
      const uploadedDatasets: Dataset[] =
        JSON.parse(savedDatasets);

      return Array.isArray(uploadedDatasets)
        ? [...initialDatasets, ...uploadedDatasets]
        : initialDatasets;
    } catch {
      return initialDatasets;
    }
  }, [savedDatasets]);

  // ================= UPLOAD PAGE NAVIGATION =================

  const handleUploadClick = () => {
    router.push("/data-management/dataset/upload");
  };

  // ================= DATASET FILTERING =================

  const filteredDatasets = useMemo(() => {
    return datasets.filter((dataset) => {
      const matchesFileType =
        fileType === "All" ||
        dataset.type === fileType;

      const matchesQuality =
        quality === "All" ||
        dataset.status === quality;

      return matchesFileType && matchesQuality;
    });
  }, [datasets, fileType, quality]);

  // ================= RESET FILTERS =================

  const handleResetFilters = () => {
    setFileType("All");
    setQuality("All");
  };

  // ================= PAGE UI =================

  return (
    <div className="min-h-screen bg-main-bg p-6">

      {/* ================= PAGE HEADING ================= */}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-2xl font-semibold text-ink">
            Dataset Library
          </h1>

          <p className="mt-1 text-sm text-ink-muted">
            Manage anonymized research datasets, inspect schemas, and launch quality checks.
          </p>

        </div>

        {/* ================= UPLOAD DATASET BUTTON ================= */}

        <Button
          type="button"
          size="lg"
          onClick={handleUploadClick}
        >
          <FileUp data-icon="inline-start" />
          Upload Dataset
        </Button>

      </div>

      {/* ================= DATASET LIBRARY CARD ================= */}

      <Card className="min-w-0">

        <DataTable<Dataset, unknown>
          columns={columns}
          data={filteredDatasets}
          searchable={true}
          sortable={false}
          pagination={true}
          selectable={false}
          pageSize={10}
          pageSizeOptions={[10, 20, 50, 100]}
          searchPlaceholder="Search datasets, targets, projects..."
          emptyMessage="No datasets found."
          getRowId={(row) => String(row.id)}
          toolbarActions={
            <>

              {/* ================= FILE TYPE FILTER ================= */}

              <Select
                value={fileType}
                onValueChange={setFileType}
              >

                <SelectTrigger
                  className="w-[150px]"
                  aria-label="Filter by file type"
                >
                  <SelectValue placeholder="All File Types" />
                </SelectTrigger>

                <SelectContent>

                  <SelectItem value="All">
                    All File Types
                  </SelectItem>

                  <SelectItem value="CSV">
                    CSV
                  </SelectItem>

                  <SelectItem value="XLSX">
                    XLSX
                  </SelectItem>

                </SelectContent>

              </Select>

              {/* ================= QUALITY STATUS FILTER ================= */}

              <Select
                value={quality}
                onValueChange={setQuality}
              >

                <SelectTrigger
                  className="w-[180px]"
                  aria-label="Filter by quality status"
                >
                  <SelectValue placeholder="All Quality Statuses" />
                </SelectTrigger>

                <SelectContent>

                  <SelectItem value="All">
                    All Quality Statuses
                  </SelectItem>

                  <SelectItem value="Good">
                    Good
                  </SelectItem>

                  <SelectItem value="Needs Review">
                    Needs Review
                  </SelectItem>

                  <SelectItem value="Pending">
                    Pending
                  </SelectItem>

                </SelectContent>

              </Select>

              {/* ================= RESET FILTERS ================= */}

              {(fileType !== "All" || quality !== "All") && (

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleResetFilters}
                >
                  Reset Filters
                </Button>

              )}

            </>
          }
        />

      </Card>

    </div>
  );
}
