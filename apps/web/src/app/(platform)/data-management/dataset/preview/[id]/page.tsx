
"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import {
  Search,
  Columns3,
  BarChart3,
  ClipboardCheck,
} from "lucide-react";

// ================= SHARED UI COMPONENTS =================

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";

// ================= BREADCRUMBS =================

import DatasetBreadcrumbs from "@/components/breadcrumbs/data-management/dataset/DatasetBreadcrumbs";

// ================= TYPES =================

type DatasetRow = Record<string, string | number | null>;

type DatasetColumn = {
  key: string;
  label: string;
  type: string;
  description: string;
};

// ================= DATASET COLUMNS =================

const columns: DatasetColumn[] = [
  {
    key: "patient_ref",
    label: "patient_ref",
    type: "ID",
    description: "Synthetic patient reference",
  },
  {
    key: "age",
    label: "Age",
    type: "Numeric",
    description: "Patient age in years",
  },
  {
    key: "diet",
    label: "Diet",
    type: "Category",
    description: "Dietary lifestyle category",
  },
  {
    key: "exercise",
    label: "Exercise",
    type: "Category",
    description: "Physical activity level",
  },
  {
    key: "fatigue",
    label: "Fatigue",
    type: "Binary",
    description: "Symptom-based predictor",
  },
  {
    key: "irregular_heartbeat",
    label: "Irregular Heartbeat",
    type: "Binary",
    description: "Symptom-based predictor",
  },
  {
    key: "dizziness",
    label: "Dizziness",
    type: "Binary",
    description: "Symptom-based predictor",
  },
  {
    key: "ihd_status",
    label: "ihd_status",
    type: "Target",
    description: "Prediction outcome",
  },
];

// ================= MOCK DATA =================

const mockRows: DatasetRow[] = [
  {
    patient_ref: "P-0001",
    age: 61,
    diet: "High Sodium",
    exercise: "Sedentary",
    fatigue: "Yes",
    irregular_heartbeat: "Yes",
    dizziness: "Yes",
    ihd_status: 1,
  },
  {
    patient_ref: "P-0002",
    age: 43,
    diet: "Balanced",
    exercise: "Regular",
    fatigue: "No",
    irregular_heartbeat: "No",
    dizziness: "No",
    ihd_status: 0,
  },
  {
    patient_ref: "P-0003",
    age: 55,
    diet: "Moderate",
    exercise: null,
    fatigue: "Yes",
    irregular_heartbeat: "No",
    dizziness: "No",
    ihd_status: 0,
  },
  {
    patient_ref: "P-0004",
    age: 68,
    diet: "High Fat",
    exercise: "Low",
    fatigue: "Yes",
    irregular_heartbeat: "Yes",
    dizziness: "Yes",
    ihd_status: 1,
  },
];

// ================= DATASET METADATA =================

const datasets: Record<
  string,
  {
    name: string;
    version: string;
    records: string;
    features: number;
    target: string;
  }
> = {
  "1": {
    name: "IHD Lifestyle and Symptom Dataset",
    version: "v1.2",
    records: "2,000",
    features: 16,
    target: "ihd_status",
  },
  "2": {
    name: "IHD Validation Holdout Cohort (Synthetic)",
    version: "v1.0",
    records: "400",
    features: 16,
    target: "ihd_status",
  },
  "3": {
    name: "Hypertension Baseline Survey",
    version: "v1.1",
    records: "1,450",
    features: 14,
    target: "htn_risk",
  },
};

// ================= MAIN PAGE =================

export default function Page() {
  const params = useParams<{ id: string }>();

  const dataset = datasets[params.id];

  // ================= STATE MANAGEMENT =================

  const [search, setSearch] = useState("");

  const [selectedColumn, setSelectedColumn] =
    useState("irregular_heartbeat");

  const [visibleColumns, setVisibleColumns] = useState(
    columns.map((column) => column.key)
  );

  const [notice, setNotice] = useState("");

  // Only the first dataset has sample preview rows.

  const rows = useMemo(
    () => (params.id === "1" ? mockRows : []),
    [params.id]
  );

  // ================= SEARCH FILTER =================

  const filteredRows = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return rows;

    return rows.filter((row) =>
      Object.values(row).some((value) =>
        String(value ?? "Missing")
          .toLowerCase()
          .includes(query)
      )
    );
  }, [search, rows]);

  // ================= COLUMN VISIBILITY =================

  const displayedColumns = columns.filter((column) =>
    visibleColumns.includes(column.key)
  );

  const toggleColumn = (key: string) => {
    setVisibleColumns((previous) => {
      if (previous.includes(key)) {
        if (previous.length === 1) return previous;

        const next = previous.filter(
          (column) => column !== key
        );

        if (selectedColumn === key) {
          setSelectedColumn(next[0]);
        }

        return next;
      }

      return [...previous, key];
    });
  };

  // ================= SELECTED COLUMN =================

  const activeColumn = columns.find(
    (column) => column.key === selectedColumn
  );

  // ================= COLUMN STATISTICS =================

  const statistics = useMemo(() => {
    const values = rows.map(
      (row) => row[selectedColumn]
    );

    const validValues = values.filter(
      (value) =>
        value !== null &&
        value !== undefined &&
        value !== ""
    );

    const missing = values.length - validValues.length;

    const uniqueValues = Array.from(
      new Set(validValues.map(String))
    );

    const distribution = uniqueValues.map((value) => {
      const count = validValues.filter(
        (item) => String(item) === value
      ).length;

      return {
        value,
        count,
        percentage: validValues.length
          ? (count / validValues.length) * 100
          : 0,
      };
    });

    return {
      missing,
      missingPercentage: values.length
        ? (missing / values.length) * 100
        : 0,
      uniqueValues,
      distribution,
    };
  }, [rows, selectedColumn]);

  // ================= UNKNOWN DATASET =================

  if (!dataset) {
    return (
      <div className="min-h-screen space-y-4 bg-main-bg p-6">

        <DatasetBreadcrumbs currentPage="Dataset Preview" />

        <Card>
          <h1 className="text-xl font-semibold text-ink">
            Dataset Preview
          </h1>

          <p className="text-sm text-ink-muted">
            Preview data is not available for this dataset.
            Uploaded datasets require preview storage or
            backend API integration.
          </p>
        </Card>

      </div>
    );
  }

  // ================= PAGE UI =================

  return (
    <div className="min-h-screen space-y-4 bg-main-bg p-6">

      {/* ================= BREADCRUMBS ================= */}

      <DatasetBreadcrumbs currentPage="Dataset Preview" />

      {/* ================= MAIN LAYOUT ================= */}

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">

        {/* ================= LEFT CONTENT ================= */}

        <div className="min-w-0 space-y-5">

          {/* ================= PAGE HEADING ================= */}

          <div>
            <h1 className="text-2xl font-semibold text-ink">
              Dataset Preview
            </h1>

            <p className="mt-1 text-xs leading-relaxed text-ink-muted">

              {dataset.name} ({dataset.version})
              {" • "}
              {dataset.records} synthetic records
              {" • "}
              {dataset.features} features
              {" • "}
              Target:{" "}

              <span className="font-mono text-primary">
                {dataset.target}
              </span>

            </p>
          </div>

          {/* ================= ACTION BUTTONS ================= */}

          <div className="flex flex-wrap gap-3">

            
            <Button
                variant="outline"
                size="sm"
                asChild
            >
                <Link
                    href={`/data-management/dataset/eda/${params.id}`}
                >
                    <BarChart3 size={15} />
                        Explore Charts (EDA)
                </Link>
            </Button>


            
            <Button
                size="sm"
                asChild
            >
                <Link
                    href={`/data-management/dataset/quality-analysis/${params.id}`}
                >
                    <ClipboardCheck size={15} />
                        Run Quality Analysis
                </Link> 
            </Button>


          </div>

          {/* ================= ACTION NOTICE ================= */}

          {notice && (
            <div
              role="status"
              className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-surface p-3 text-xs text-ink-secondary"
            >
              {notice}

              <Button
                variant="ghost"
                size="xs"
                onClick={() => setNotice("")}
              >
                Dismiss
              </Button>
            </div>
          )}

          {/* ================= SEARCH AND COLUMN FILTER ================= */}

          <Card className="gap-3 p-3">

            <div className="flex flex-wrap items-center gap-3">

              {/* Search Input */}

              <div className="relative min-w-0 flex-1">

                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
                />

                <Input
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search patient_ref or value..."
                  aria-label="Search dataset records"
                  className="h-9 pl-9 text-xs"
                />

              </div>

              {/* Column Visibility */}

              <DropdownMenu>

                <DropdownMenuTrigger asChild>

                  <Button variant="outline" size="sm">
                    <Columns3 size={15} />
                    Columns ({visibleColumns.length}/
                    {columns.length})
                  </Button>

                </DropdownMenuTrigger>

                <DropdownMenuContent align="start">

                  {columns.map((column) => (

                    <DropdownMenuCheckboxItem
                      key={column.key}
                      checked={visibleColumns.includes(
                        column.key
                      )}
                      disabled={
                        visibleColumns.length === 1 &&
                        visibleColumns.includes(column.key)
                      }
                      onCheckedChange={() =>
                        toggleColumn(column.key)
                      }
                      onSelect={(event) =>
                        event.preventDefault()
                      }
                    >
                      {column.label}
                    </DropdownMenuCheckboxItem>

                  ))}

                </DropdownMenuContent>

              </DropdownMenu>

              {/* Record Count */}

              <p className="text-xs text-ink-muted">

                Showing {filteredRows.length} of{" "}
                {rows.length} preview rows

              </p>

            </div>

          </Card>

          {/* ================= DATASET PREVIEW TABLE ================= */}

          <Card className="min-w-0 gap-0 p-0">

            <Table>

              <TableHeader>

                <TableRow>

                  {displayedColumns.map((column) => {

                    const isSelected =
                      selectedColumn === column.key;

                    const isTarget =
                      column.key === dataset.target;

                    return (

                      <TableHead
                        key={column.key}
                        className={`h-auto min-w-20 whitespace-normal p-3 ${isSelected ? "bg-primary-soft text-on-primary-soft" : isTarget ? "bg-surface-secondary text-primary" : "bg-surface-secondary text-ink-secondary"}`}
                      >

                        <button
                          type="button"
                          onClick={() =>
                            setSelectedColumn(column.key)
                          }
                          aria-pressed={isSelected}
                          className="w-full text-left text-xs"
                        >

                          <span className="block font-medium">
                            {column.label}
                          </span>

                          <span className="mt-1 block text-xs font-normal">
                            {column.type}
                          </span>

                          {isSelected && (
                            <span className="mt-1 block text-xs">
                              (Selected)
                            </span>
                          )}

                        </button>

                      </TableHead>

                    );
                  })}

                </TableRow>

              </TableHeader>

              <TableBody>

                {filteredRows.length === 0 ? (

                  <TableRow>

                    <TableCell
                      colSpan={displayedColumns.length}
                      className="h-28 text-center text-sm text-ink-muted"
                    >
                      {rows.length === 0
                        ? "Preview records are not available yet."
                        : "No matching records found."}
                    </TableCell>

                  </TableRow>

                ) : (

                  filteredRows.map((row, index) => (

                    <TableRow key={index}>

                      {displayedColumns.map((column) => {

                        const value = row[column.key];

                        const isMissing =
                          value === null ||
                          value === undefined ||
                          value === "";

                        return (

                          <TableCell
                            key={column.key}
                            className={`whitespace-normal p-3 text-xs ${isMissing ? "bg-warning-soft text-on-warning-soft" : "text-ink-secondary"}`}
                          >

                            {isMissing ? (

                              <span className="font-medium">
                                Missing
                              </span>

                            ) : column.key === dataset.target ? (

                              <div className="font-mono">

                                <span>{String(value)}</span>

                                <span className="block">
                                  {value === 1
                                    ? "(Positive)"
                                    : "(Negative)"}
                                </span>

                              </div>

                            ) : column.key === "patient_ref" ? (

                              <span className="font-mono">
                                {String(value)}
                              </span>

                            ) : (

                              String(value)

                            )}

                          </TableCell>

                        );
                      })}

                    </TableRow>

                  ))

                )}

              </TableBody>

            </Table>

          </Card>

        </div>

        {/* ================= RIGHT COLUMN DETAILS ================= */}

        <Card className="gap-5 p-4">

          {activeColumn && rows.length > 0 ? (

            <>

              {/* Selected Column Heading */}

              <div>

                <p className="text-xs font-medium uppercase tracking-wide text-primary">
                  Selected Column
                </p>

                <h2 className="mt-2 text-base font-semibold text-ink">
                  {activeColumn.label}
                </h2>

                <p className="mt-1 text-xs text-ink-muted">
                  {activeColumn.description}
                </p>

              </div>

              {/* ================= COLUMN INFORMATION ================= */}

              <div className="space-y-4 border-t border-border-subtle pt-4">

                <div className="flex justify-between gap-3 text-xs">

                  <span className="text-ink-muted">
                    Detected Type
                  </span>

                  <span className="text-right font-medium text-ink">
                    {activeColumn.type === "Binary"
                      ? "Binary Categorical"
                      : activeColumn.type}
                  </span>

                </div>

                <div className="flex justify-between gap-3 text-xs">

                  <span className="text-ink-muted">
                    Unique Values
                  </span>

                  <span className="text-right font-medium text-ink">
                    {statistics.uniqueValues.length}
                  </span>

                </div>

                <div className="flex justify-between gap-3 text-xs">

                  <span className="text-ink-muted">
                    Missing Values
                  </span>

                  <span
                    className={
                      statistics.missing > 0
                        ? "font-medium text-on-warning-soft"
                        : "font-medium text-ink"
                    }
                  >
                    {statistics.missing} (
                    {statistics.missingPercentage.toFixed(1)}
                    %)
                  </span>

                </div>

                <div className="flex justify-between gap-3 text-xs">

                  <span className="text-ink-muted">
                    Example Values
                  </span>

                  <span className="text-right font-mono text-ink">
                    {statistics.uniqueValues
                      .slice(0, 3)
                      .join(", ") || "—"}
                  </span>

                </div>

              </div>

              {/* ================= VALUE DISTRIBUTION ================= */}

              <div className="space-y-4 border-t border-border-subtle pt-4">

                <h3 className="text-xs font-semibold text-ink">
                  Value Distribution
                </h3>

                {statistics.distribution.map(
                  (item, index) => (

                    <div
                      key={item.value}
                      className="space-y-2"
                    >

                      <div className="flex justify-between gap-2 text-xs">

                        <span className="text-ink-secondary">
                          {item.value}
                        </span>

                        <span className="text-ink-muted">
                          {item.percentage.toFixed(1)}% (
                          {item.count})
                        </span>

                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-surface-secondary">

                        <div
                          className={`h-full rounded-full ${index % 2 === 0 ? "bg-primary" : "bg-module-graph"}`}
                          style={{
                            width: `${item.percentage}%`,
                          }}
                        />

                      </div>

                    </div>

                  )
                )}

                <p className="text-xs text-ink-muted">
                  Statistics calculated from available
                  preview records only.
                </p>

              </div>

            </>

          ) : (

            <p className="text-sm text-ink-muted">
              Column statistics will appear when preview
              records are available.
            </p>

          )}

        </Card>

      </div>

    </div>
  );
}
