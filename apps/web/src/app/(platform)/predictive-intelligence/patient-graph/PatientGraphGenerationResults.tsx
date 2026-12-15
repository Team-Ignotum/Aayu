"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BadgeCheck,
  BarChart3,
  Clock3,
  Network,
  ShieldAlert,
} from "lucide-react";

import { PatientGraphBreadcrumbs } from "@/components/breadcrumbs/predictive-intelligence/patient-graph/PatientGraphBreadcrumbs";
import { GraphGenerationJobPanel } from "./GraphGenerationJobPanel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { demoGraphGenerationPreview } from "@/lib/patient-graph-demo-data";
import type { GraphGenerationStatus } from "@/types/patient-graph-workflow";

interface PatientGraphGenerationResultsProps {
  configurationName: string;
  similarityLabel: string;
  constructionLabel: string;
  edgeWeightingLabel: string;
  neighbourCount: number;
  preparedDatasetName: string;
  preparedDatasetVersion: string;
  patientCount: number;
  graphVersion: string;
  configurationLoadError: string;
  onEditParameters: () => void;
  onPatientGraphsClick: () => void;
}

const formatNumber = new Intl.NumberFormat("en-US");

export function PatientGraphGenerationResults({
  configurationName,
  similarityLabel,
  constructionLabel,
  edgeWeightingLabel,
  neighbourCount,
  preparedDatasetName,
  preparedDatasetVersion,
  patientCount,
  graphVersion,
  configurationLoadError,
  onEditParameters,
  onPatientGraphsClick,
}: PatientGraphGenerationResultsProps) {
  const [jobStatus, setJobStatus] =
    useState<GraphGenerationStatus>("completed");
  const edgeCount = demoGraphGenerationPreview.edgeCount;
  const progress =
    jobStatus === "running"
      ? 56
      : jobStatus === "completed"
        ? 100
        : jobStatus === "failed"
          ? 42
          : jobStatus === "cancelled"
            ? 28
            : 0;
  const statusLabel =
    jobStatus[0].toUpperCase() + jobStatus.slice(1) + " · Demo";
  const statusVariant =
    jobStatus === "completed"
      ? "success"
      : jobStatus === "failed"
        ? "error"
        : jobStatus === "running"
          ? "graph"
          : jobStatus === "cancelled"
            ? "warning"
            : "info";
  const stageStatus =
    jobStatus === "completed"
      ? "Complete · Demo"
      : jobStatus === "running"
        ? "Running · Demo"
        : jobStatus === "queued"
          ? "Queued · Demo"
        : jobStatus === "failed"
          ? "Failed · Demo"
          : jobStatus === "cancelled"
            ? "Cancelled · Demo"
            : "Not run · Demo";
  const stages = [
    {
      name: "Prepared Dataset Metadata",
      output: `${preparedDatasetName} · ${preparedDatasetVersion}`,
      duration: "Demo",
      status: stageStatus,
    },
    {
      name: `${similarityLabel} Preview`,
      output: "No similarity calculations are performed",
      duration: "—",
      status: stageStatus,
    },
    {
      name: constructionLabel,
      output: `${formatNumber.format(edgeCount)} illustrative edges`,
      duration: "—",
      status: stageStatus,
    },
    {
      name: "Privacy and Integrity",
      output: "Backend validation not connected",
      duration: "—",
      status: "Not verified",
    },
  ];
  return (
    <main className="min-h-[calc(100dvh-3rem)] bg-main-bg p-5 md:p-8">
      <div className="mx-auto max-w-[1440px] space-y-5">
        <PatientGraphBreadcrumbs
          onPatientGraphsClick={onPatientGraphsClick}
        />

        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-[28px] leading-[34px] font-semibold tracking-[-0.4px] text-ink">
              Generate Patient Graphs
            </h1>
            <p className="text-sm leading-5 text-ink-secondary">
              Build, validate, and inspect generated patient similarity graphs
              before exploring node neighbourhoods.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onEditParameters}
            >
              Edit Parameters
            </Button>
            <Button
              asChild
              className="bg-module-graph text-white"
            >
              <Link href="/predictive-intelligence/patient-graph/generate/analysis">
                <BarChart3 className="size-4" />
                Graph Analyzer
              </Link>
            </Button>
          </div>
        </header>

        <Card className="gap-3">
          <CardContent className="space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-module-graph-soft text-on-module-graph-soft">
                  <Network className="size-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate text-sm font-semibold text-ink">
                      {configurationName}
                    </h2>
                    <Badge variant={statusVariant}>
                      {statusLabel}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-ink-secondary">
                    Source: {preparedDatasetName} ({preparedDatasetVersion}) ·{" "}
                    {formatNumber.format(patientCount)} demo records ·{" "}
                    {similarityLabel} · {constructionLabel}
                    {" · "}
                    {edgeWeightingLabel}
                    {neighbourCount > 0 ? ` (k = ${neighbourCount})` : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-ink-secondary">
                <span>
                  Demo Version: <strong className="text-ink">{graphVersion}</strong>
                </span>
                <span>
                  Progress: <strong className="text-module-graph">{progress}%</strong>
                </span>
              </div>
            </div>

            <div
              role="progressbar"
              aria-label="Graph generation demo progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              className="h-2 overflow-hidden rounded-full bg-module-graph-soft"
            >
              <div
                className="h-full rounded-full bg-module-graph transition-[width]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <ol className="grid gap-2 text-xs text-ink-secondary sm:grid-cols-2 xl:grid-cols-4">
              {[
                "Prepared dataset selected",
                `${similarityLabel} preview selected`,
                `${constructionLabel} options reviewed`,
                "Privacy checks not verified",
              ].map((step, index) => (
                <li key={step} className="flex items-center gap-2">
                  <BadgeCheck
                    className={`size-4 shrink-0 ${
                      index === 3 ? "text-warning" : "text-info"
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {index + 1}. {step}
                  </span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        <p className="rounded-md border border-info/20 bg-info-soft px-3 py-2 text-xs text-on-info-soft">
          Demonstration results only. This page is not connected to a graph
          generation service; all metrics and status updates are illustrative.
          No graph was generated or saved.
        </p>

        {configurationLoadError && (
          <p role="alert" className="text-xs text-error">
            {configurationLoadError}
          </p>
        )}

        <section
          aria-label="Illustrative graph summary"
          className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
        >
          <MetricCard
            label="Total Patient Nodes"
            value={formatNumber.format(patientCount)}
            detail="Synthetic demo dataset"
          />
          <MetricCard
            label="Illustrative Edge Count"
            value={formatNumber.format(edgeCount)}
            detail="Not calculated from the selected configuration"
          />
          <MetricCard
            label="Demo Mean Similarity"
            value="0.814"
            detail="Illustrative only · not calculated"
            emphasis
          />
          <MetricCard
            label="Demo Components"
            value="3"
            detail="Illustrative only · not calculated"
          />
        </section>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)]">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-3">
              <CardTitle>Graph Generation Pipeline</CardTitle>
              <span className="font-mono text-xs text-ink-muted">Job #GRF-2048</span>
            </CardHeader>

            <CardContent className="space-y-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pipeline Stage</TableHead>
                    <TableHead>Output Summary</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stages.map((stage) => (
                    <TableRow key={stage.name}>
                      <TableCell className="font-medium">{stage.name}</TableCell>
                      <TableCell className="text-ink-secondary">
                        {stage.output}
                      </TableCell>
                      <TableCell className="whitespace-nowrap tabular-nums">
                        {stage.duration}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            stage.status === "Not verified"
                              ? "warning"
                              : jobStatus === "failed"
                                ? "error"
                                : "info"
                          }
                        >
                          {stage.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <div className="flex items-start gap-2 rounded-lg border border-module-graph/20 bg-module-graph-soft p-3 text-on-module-graph-soft">
                <ShieldAlert className="mt-0.5 size-4 shrink-0" />
                <p className="text-xs leading-4">
                  <span className="font-semibold">
                    Privacy and leakage checks are not verified:
                  </span>{" "}
                  the screen excludes target metadata from selected feature
                  lists, but no backend graph validation has run.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Edge Similarity Distribution</CardTitle>
              <p className="text-xs text-ink-secondary">
                Illustrative distribution; no edge weights were calculated
              </p>
            </CardHeader>

            <CardContent className="space-y-4">
              <div
                role="img"
                aria-label="Edge similarity distribution: 12 percent from 0.6 to 0.7, 31 percent from 0.7 to 0.8, 39 percent from 0.8 to 0.9, and 18 percent from 0.9 to 1.0"
                className="flex h-48 items-end justify-around gap-4 rounded-lg border border-border-subtle bg-surface-secondary px-5 pb-8 pt-5"
              >
                {demoGraphGenerationPreview.similarityBuckets.map((bucket, index) => (
                  <div
                    key={bucket.range}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                  >
                    <span className="text-[10px] text-ink-muted">
                      {bucket.percentage}%
                    </span>
                    <div
                      className={`w-full max-w-12 rounded-t-sm ${
                        index === 2 ? "bg-module-graph" : "bg-module-graph/70"
                      }`}
                      style={{ height: `${bucket.percentage * 1.5}%` }}
                    />
                    <span className="whitespace-nowrap text-[10px] text-ink-muted">
                      {bucket.range}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3 text-xs text-ink-secondary">
                <span className="flex items-center gap-1.5">
                  <Clock3 className="size-3.5" />
                  {jobStatus === "completed"
                    ? "Demo preview complete"
                    : `Demo job ${jobStatus}`}
                </span>
                <span className="font-mono">
                  {formatNumber.format(patientCount)} demo nodes ·{" "}
                  {formatNumber.format(edgeCount)} illustrative edges
                </span>
              </div>

            </CardContent>
          </Card>
        </div>

        <GraphGenerationJobPanel
          status={jobStatus}
          onStatusChange={setJobStatus}
        />
      </div>
    </main>
  );
}

interface MetricCardProps {
  label: string;
  value: string;
  detail: string;
  emphasis?: boolean;
}

function MetricCard({ label, value, detail, emphasis = false }: MetricCardProps) {
  return (
    <Card className="gap-2 p-4">
      <p className="text-xs text-ink-secondary">{label}</p>
      <p
        className={`text-xl font-semibold tabular-nums ${
          emphasis ? "text-module-graph" : "text-ink"
        }`}
      >
        {value}
      </p>
      <p className="text-xs text-ink-muted">{detail}</p>
    </Card>
  );
}
