"use client";

import { useState } from "react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const records = [
  {
    id: "P-0001",
    type: "Individual",
    model: "GCN v1.0",
    output: "Positive (0.78)",
    timestamp: "Today, 14:22",
    probability: "0.78",
    patient: [
      ["Age", "58 yrs"],
      ["Systolic BP", "146 mmHg"],
      ["Cholesterol", "242 mg/dL"],
      ["Exercise Angina", "Yes"],
    ],
  },
  {
    id: "BATCH-014",
    type: "Batch (120)",
    model: "GCN v1.0",
    output: "44 Pos / 76 Neg",
    timestamp: "Today, 13:05",
    probability: "",
    patient: [
      ["Cohort Size", "120 records"],
      ["Positive Class", "44 records"],
      ["Negative Class", "76 records"],
      ["Source", "Synthetic demo cohort"],
    ],
  },
  {
    id: "P-0002",
    type: "Individual",
    model: "Random Forest v1.0",
    output: "Negative (0.21)",
    timestamp: "Yesterday, 17:40",
    probability: "0.21",
    patient: [
      ["Age", "54 yrs"],
      ["Systolic BP", "128 mmHg"],
      ["Cholesterol", "220 mg/dL"],
      ["Exercise Angina", "No"],
    ],
  },
  {
    id: "P-0003",
    type: "Individual",
    model: "GCN v1.0",
    output: "Positive (0.82)",
    timestamp: "Yesterday, 16:12",
    probability: "0.82",
    patient: [
      ["Age", "61 yrs"],
      ["Systolic BP", "142 mmHg"],
      ["Cholesterol", "258 mg/dL"],
      ["Exercise Angina", "Yes"],
    ],
  },
] as const;

type PredictionRecord = (typeof records)[number];

export default function PredictionHistoryPage() {
  const [query, setQuery] = useState("");
  const [runType, setRunType] = useState("all");
  const [modelFilter, setModelFilter] = useState("all");
  const [selectedId, setSelectedId] = useState("P-0001");
  const [includedInReport, setIncludedInReport] = useState(false);

  const filteredRecords = records.filter((record) => {
    const search = query.trim().toLowerCase();
    const matchesQuery =
      search.length === 0 ||
      `${record.id} ${record.type} ${record.model}`.toLowerCase().includes(search);
    const matchesType =
      runType === "all" || (runType === "batch" ? record.type.startsWith("Batch") : record.type === "Individual");
    const matchesModel = modelFilter === "all" || record.model === modelFilter;
    return matchesQuery && matchesType && matchesModel;
  });

  const selectedRecord: PredictionRecord =
    records.find((record) => record.id === selectedId) ?? records[0];

  return (
    <main className="min-h-[calc(100dvh-48px)] bg-main-bg">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 p-4 sm:p-6 lg:p-8">
        <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-[28px] leading-[34px] font-semibold text-ink">
              Prediction Results and History
            </h1>
            <p className="mt-1 text-sm leading-5 text-ink-secondary">
              De-identified audit log of individual and batch prediction runs (no PHI stored).
              Synthetic demonstration records.
            </p>
          </div>
          <Button className="shrink-0 self-start sm:self-auto" asChild>
            <Link href="/result-utilization/predictions/individual">New Prediction</Link>
          </Button>
        </header>

        <section
          aria-label="Search and filter prediction history"
          className="flex flex-col gap-2 rounded-lg border border-border-subtle bg-surface p-3 sm:flex-row sm:items-center"
        >
          <label className="min-w-0 flex-1">
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by Patient ID (e.g. P-0001) or Batch ID..."
              aria-label="Search by patient ID or batch ID"
            />
          </label>
          <Select value={runType} onValueChange={setRunType}>
            <SelectTrigger className="w-full sm:w-36" aria-label="Filter by run type">
              <SelectValue placeholder="All Run Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Run Types</SelectItem>
              <SelectItem value="individual">Individual</SelectItem>
              <SelectItem value="batch">Batch</SelectItem>
            </SelectContent>
          </Select>
          <Select value={modelFilter} onValueChange={setModelFilter}>
            <SelectTrigger className="w-full sm:w-40" aria-label="Filter by model">
              <SelectValue placeholder="All Models" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Models</SelectItem>
              <SelectItem value="GCN v1.0">GCN v1.0</SelectItem>
              <SelectItem value="Random Forest v1.0">Random Forest v1.0</SelectItem>
            </SelectContent>
          </Select>
        </section>

        <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.9fr)]">
          <Card className="gap-0 p-0">
            <Table className="min-w-[620px]">
              <TableHeader>
                <TableRow>
                  <TableHead>Record / Batch ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Model</TableHead>
                  <TableHead>Output</TableHead>
                  <TableHead>Timestamp</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((record) => (
                    <TableRow
                      key={record.id}
                      data-state={selectedId === record.id ? "selected" : undefined}
                    >
                      <TableCell>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedId(record.id);
                            setIncludedInReport(false);
                          }}
                          className="font-mono text-xs font-medium text-ink hover:text-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
                          aria-label={`View record ${record.id}`}
                        >
                          {record.id}
                        </button>
                      </TableCell>
                      <TableCell>{record.type}</TableCell>
                      <TableCell>{record.model}</TableCell>
                      <TableCell>
                        {record.probability ? (
                          <Badge variant={record.output.startsWith("Positive") ? "ml" : "secondary"}>
                            {record.output}
                          </Badge>
                        ) : (
                          <span>{record.output}</span>
                        )}
                      </TableCell>
                      <TableCell>{record.timestamp}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-ink-muted">
                      No prediction records match these filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>

          <Card className="gap-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[15px] leading-[22px] font-semibold text-ink">
                Selected Record: {selectedRecord.id}
              </h2>
              {selectedRecord.probability && (
                <Badge variant="ml">{selectedRecord.probability}</Badge>
              )}
            </div>
            <p className="text-xs leading-4 text-ink-muted">
              Research decision-support output only. No personally identifiable
              information is stored.
            </p>
            <dl>
              {selectedRecord.patient.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-3 border-b border-border-subtle py-2 last:border-b-0"
                >
                  <dt className="text-xs leading-4 text-ink-secondary">{label}</dt>
                  <dd className="text-xs leading-4 font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <Button
              type="button"
              variant={includedInReport ? "secondary" : "outline"}
              aria-pressed={includedInReport}
              onClick={() => setIncludedInReport((included) => !included)}
            >
              {includedInReport ? "Selected for Report" : "Include in Report"}
            </Button>
            {includedInReport && (
              <p role="status" className="text-xs leading-4 text-ink-muted">
                Selected in this demo session; it has not been saved to a report.
              </p>
            )}
          </Card>
        </div>
      </div>
    </main>
  );
}
