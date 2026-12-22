"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { Check, CheckCircle2, FileCheck2, Upload } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const previewRows = [
  { patientId: "P-2001", age: "62 yrs / 152 mmHg", classification: "IHD Positive", probability: "0.84" },
  { patientId: "P-2002", age: "44 yrs / 118 mmHg", classification: "IHD Negative", probability: "0.19" },
  { patientId: "P-2003", age: "57 yrs / 140 mmHg", classification: "IHD Positive", probability: "0.71" },
  { patientId: "P-2004", age: "51 yrs / 126 mmHg", classification: "IHD Negative", probability: "0.27" },
];

const steps = [
  "Select Model (GCN v1.0)",
  "Upload Cohort CSV",
  "Schema & Scaler Validated",
  "Batch Results Ready",
];

export default function BatchPredictionPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("ihd_cohort_batch_014.csv");
  const [fileMessage, setFileMessage] = useState("");

  function handleFileSelection(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setFileMessage("Choose a CSV file. No file was uploaded or processed.");
      event.target.value = "";
      return;
    }

    setFileName(file.name);
    setFileMessage(
      "CSV selected locally. This demo does not upload, validate, or score the file; the table remains synthetic preview data.",
    );
  }

  function exportPreviewCsv() {
    const header = ["Patient ID", "Age / BP", "Predicted Class", "Probability"];
    const rows = previewRows.map((row) => [
      row.patientId,
      row.age,
      row.classification,
      row.probability,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(","))
      .join("\r\n");
    const blobUrl = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const downloadLink = document.createElement("a");
    downloadLink.href = blobUrl;
    downloadLink.download = "synthetic_batch_prediction_preview.csv";
    downloadLink.click();
    URL.revokeObjectURL(blobUrl);
  }

  return (
    <main className="min-h-[calc(100dvh-48px)] bg-main-bg">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 p-4 sm:p-6 lg:p-8">
        <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-[28px] leading-[34px] font-semibold text-ink">
              Batch Prediction
            </h1>
            <p className="mt-1 text-sm leading-5 text-ink-secondary">
              Upload a de-identified CSV cohort to run fitted preprocessing and
              batch scoring.
            </p>
          </div>
          <Button className="shrink-0 self-start sm:self-auto" onClick={exportPreviewCsv}>
            Export Results CSV
          </Button>
        </header>

        <ol
          aria-label="Batch prediction workflow"
          className="grid gap-2 rounded-lg border border-border-subtle bg-surface p-3 sm:grid-cols-2 xl:grid-cols-4"
        >
          {steps.map((step, index) => {
            const isCurrent = index === steps.length - 1;
            return (
              <li
                key={step}
                aria-current={isCurrent ? "step" : undefined}
                className={`flex items-center gap-2 text-xs leading-4 ${
                  isCurrent ? "text-primary" : "text-ink"
                }`}
              >
                <span
                  className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                    isCurrent
                      ? "bg-primary text-on-primary"
                      : "bg-success-soft text-on-success-soft"
                  }`}
                >
                  {isCurrent ? index + 1 : <Check size={12} aria-hidden="true" />}
                </span>
                {step}
              </li>
            );
          })}
        </ol>

        <div className="grid items-start gap-4 lg:grid-cols-[minmax(300px,0.8fr)_minmax(0,1.2fr)]">
          <Card className="gap-3 p-4">
            <h2 className="text-[15px] leading-[22px] font-semibold text-ink">
              Uploaded Cohort File
            </h2>
            <div className="flex min-h-36 flex-col items-center justify-center rounded-lg border border-dashed border-border-subtle bg-surface-secondary p-4 text-center">
              <FileCheck2 size={20} className="text-primary" aria-hidden="true" />
              <p className="mt-2 text-xs font-medium text-ink">{fileName}</p>
              <p className="mt-1 text-xs leading-4 text-ink-muted">
                120 synthetic patient records · 9/9 required features matched
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,text/csv"
                className="sr-only"
                aria-label="Choose a de-identified cohort CSV file"
                onChange={handleFileSelection}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload aria-hidden="true" />
                Replace CSV File
              </Button>
            </div>
            <div
              role="note"
              className="flex items-start gap-2 rounded-lg border border-success/20 bg-success-soft p-3 text-xs leading-4 text-on-success-soft"
            >
              <CheckCircle2 size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p>
                Synthetic sample preview ready. CSV upload, schema validation,
                preprocessing, and batch scoring aren’t connected.
              </p>
            </div>
            {fileMessage && (
              <p role="status" className="text-xs leading-4 text-ink-secondary">
                {fileMessage}
              </p>
            )}
          </Card>

          <Card className="gap-3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[15px] leading-[22px] font-semibold text-ink">
                Batch Scoring Preview (Run BATCH-014)
              </h2>
              <Badge variant="info">Research decision-support only</Badge>
            </div>
            <Table className="min-w-[520px]">
              <TableHeader>
                <TableRow>
                  <TableHead>Patient ID</TableHead>
                  <TableHead>Age / BP</TableHead>
                  <TableHead>Predicted Class</TableHead>
                  <TableHead>Probability</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {previewRows.map((row) => (
                  <TableRow key={row.patientId}>
                    <TableCell className="font-mono text-xs">{row.patientId}</TableCell>
                    <TableCell>{row.age}</TableCell>
                    <TableCell>
                      <Badge variant={row.classification === "IHD Positive" ? "ml" : "secondary"}>
                        {row.classification}
                      </Badge>
                    </TableCell>
                    <TableCell className="tabular-nums">{row.probability}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <p className="text-xs leading-4 text-ink-muted">
              The rows above are synthetic demonstration data and are not
              results from the selected CSV file.
            </p>
          </Card>
        </div>
      </div>
    </main>
  );
}
