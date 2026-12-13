"use client";

import { useState } from "react";
import {
  BadgeCheck,
  Check,
  Clock3,
  Network,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

import { PatientGraphBreadcrumbs } from "@/components/breadcrumbs/predictive-intelligence/patient-graph/PatientGraphBreadcrumbs";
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

interface PatientGraphGenerationResultsProps {
  configurationName: string;
  similarityLabel: string;
  constructionLabel: string;
  edgeWeightingLabel: string;
  neighbourCount: number;
  onEditParameters: () => void;
  onPatientGraphsClick: () => void;
}

const pipelineStages = [
  {
    name: "Feature Extraction",
    output: "9 clinical & lifestyle predictors",
    duration: "8.42s",
    status: "Passed",
  },
  {
    name: "Leakage & Integrity Check",
    output: "Zero target or ID attributes in edges",
    duration: "0.31s",
    status: "Verified",
  },
];

const similarityBuckets = [
  { range: "0.6–0.7", percentage: 12 },
  { range: "0.7–0.8", percentage: 31 },
  { range: "0.8–0.9", percentage: 39 },
  { range: "0.9–1.0", percentage: 18 },
];

const formatNumber = new Intl.NumberFormat("en-US");

export function PatientGraphGenerationResults({
  configurationName,
  similarityLabel,
  constructionLabel,
  edgeWeightingLabel,
  neighbourCount,
  onEditParameters,
  onPatientGraphsClick,
}: PatientGraphGenerationResultsProps) {
  const [actionNotice, setActionNotice] = useState("");
  const edgeCount = 1994 * neighbourCount;
  const stages = [
    pipelineStages[0],
    {
      name: `${similarityLabel} Matrix`,
      output: "3,976,036 pairwise scores",
      duration: "2.31s",
      status: "Passed",
    },
    {
      name: constructionLabel,
      output: `${formatNumber.format(edgeCount)} ${edgeWeightingLabel.toLowerCase()} edges retained`,
      duration: "1.14s",
      status: "Passed",
    },
    pipelineStages[1],
  ];
  const unavailableAction = (action: string) => {
    setActionNotice(
      `${action} is not available yet. These are illustrative demo results; graph generation and exploration are not connected to a service.`,
    );
  };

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
              type="button"
              onClick={() => unavailableAction("Patient Graph Explorer")}
              className="bg-module-graph text-white"
            >
              <Network className="size-4" />
              Patient Graph Explorer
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
                    <Badge variant="success">
                      <Check aria-hidden="true" />
                      Generated (Demo)
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-ink-secondary">
                    Source: IHD Lifestyle &amp; Symptom (1,994 patients) ·{" "}
                    {similarityLabel} · {constructionLabel} (k = {neighbourCount})
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-ink-secondary">
                <span>
                  Build Time: <strong className="text-ink">4.18s</strong>
                </span>
                <span>
                  Progress: <strong className="text-module-graph">100%</strong>
                </span>
              </div>
            </div>

            <div
              role="progressbar"
              aria-label="Graph generation demo progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={100}
              className="h-2 overflow-hidden rounded-full bg-module-graph-soft"
            >
              <div className="h-full w-full rounded-full bg-module-graph" />
            </div>

            <ol className="grid gap-2 text-xs text-ink-secondary sm:grid-cols-2 xl:grid-cols-4">
              {[
                "Feature Matrix Normalized",
                "Pairwise Cosine Computed",
                `KNN Edges Pruned (k=${neighbourCount})`,
                "Privacy Guard Verified",
              ].map((step, index) => (
                <li key={step} className="flex items-center gap-2">
                  <BadgeCheck className="size-4 shrink-0 text-success" />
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
          generation service; all generated metrics shown here are illustrative.
        </p>

        <section
          aria-label="Generated graph summary"
          className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
        >
          <MetricCard
            label="Total Patient Nodes"
            value="1,994"
            detail="100% anonymized records"
          />
          <MetricCard
            label="Generated Edges"
            value={formatNumber.format(edgeCount)}
            detail={`Avg. node degree: ${neighbourCount.toFixed(1)}`}
          />
          <MetricCard
            label="Mean Edge Similarity"
            value="0.814"
            detail="Range: 0.62 – 0.96"
            emphasis
          />
          <MetricCard
            label="Connected Components"
            value="3"
            detail="Largest cluster: 1,982 nodes"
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
                        <Badge variant="success">{stage.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <div className="flex items-start gap-2 rounded-lg border border-module-graph/20 bg-module-graph-soft p-3 text-on-module-graph-soft">
                <ShieldAlert className="mt-0.5 size-4 shrink-0" />
                <p className="text-xs leading-4">
                  <span className="font-semibold">
                    Leakage &amp; Privacy Guard Passed:
                  </span>{" "}
                  Target labels (<span className="font-mono">ihd_status</span>)
                  and patient identifiers (
                  <span className="font-mono">patient_ref</span>) were excluded
                  during similarity computation.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Edge Similarity Distribution</CardTitle>
              <p className="text-xs text-ink-secondary">
                Distribution of {formatNumber.format(edgeCount)} retained KNN
                edge weights
              </p>
            </CardHeader>

            <CardContent className="space-y-4">
              <div
                role="img"
                aria-label="Edge similarity distribution: 12 percent from 0.6 to 0.7, 31 percent from 0.7 to 0.8, 39 percent from 0.8 to 0.9, and 18 percent from 0.9 to 1.0"
                className="flex h-48 items-end justify-around gap-4 rounded-lg border border-border-subtle bg-surface-secondary px-5 pb-8 pt-5"
              >
                {similarityBuckets.map((bucket, index) => (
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
                  Ready for interactive inspection
                </span>
                <span className="font-mono">
                  1,994 nodes · {formatNumber.format(edgeCount)} edges
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  onClick={() => unavailableAction("Patient Graph Explorer")}
                  className="bg-module-graph text-white"
                >
                  <Sparkles className="size-4" />
                  Patient Graph Explorer
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => unavailableAction("Graph Analysis")}
                >
                  Graph Analysis
                </Button>
              </div>
              {actionNotice && (
                <p role="status" className="text-xs text-ink-secondary">
                  {actionNotice}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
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
