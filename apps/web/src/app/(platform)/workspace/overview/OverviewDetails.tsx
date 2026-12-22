"use client";

import Link from "next/link";

import {
  CheckCircle2,
  Circle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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

import { cn } from "@/lib/utils";

// ================= MODEL TYPE =================

type Model = {
  id: string;
  name: string;
  approach: "Conventional ML" | "GNN";
  auc: number;
  recall: number;
  f1: number;
  status: "Completed" | "Running";
};

// ================= MODEL DATA =================

const models: Model[] = [
  {
    id: "EXP-001",
    name: "Random Forest v1.0",
    approach: "Conventional ML",
    auc: 0.892,
    recall: 86.5,
    f1: 0.858,
    status: "Completed",
  },
  {
    id: "EXP-002",
    name: "Support Vector Machine v1.0",
    approach: "Conventional ML",
    auc: 0.864,
    recall: 83.2,
    f1: 0.829,
    status: "Completed",
  },
  {
    id: "EXP-003",
    name: "GCN v1.0",
    approach: "GNN",
    auc: 0.904,
    recall: 88.4,
    f1: 0.871,
    status: "Completed",
  },
  {
    id: "EXP-004",
    name: "GraphSAGE v1.0",
    approach: "GNN",
    auc: 0.898,
    recall: 87.9,
    f1: 0.866,
    status: "Running",
  },
];

// ================= CHECKLIST DATA =================

const checklist = [
  {
    label: "Upload IHD Lifestyle and Symptom Dataset",
    status: "completed",
  },
  {
    label: "Run automated data quality check",
    status: "completed",
  },
  {
    label: "Train baseline Random Forest & GCN",
    status: "completed",
  },
  {
    label: "Compare conventional ML vs. GNN models",
    status: "current",
  },
  {
    label: "Generate research evaluation report",
    status: "pending",
  },
] as const;

// ================= PREDICTION DATA =================

const predictions = [
  {
    id: "P-0001",
    model: "GCN v1.0 • Individual",
    positive: true,
    score: 0.78,
  },
  {
    id: "P-0002",
    model: "Random Forest v1.0",
    positive: false,
    score: 0.19,
  },
  {
    id: "P-0003",
    model: "GCN v1.0 • Individual",
    positive: false,
    score: 0.24,
  },
];

// ================= MODEL PERFORMANCE COMPONENT =================

function ModelPerformanceCard({
  model,
}: {
  model: Model;
}) {
  const isGraph = model.approach === "GNN";

  return (
    <div className="min-w-0 rounded-lg border border-border-subtle bg-surface-secondary p-3">

      <div className="flex flex-wrap items-baseline justify-between gap-2">

        <p className="text-sm font-medium text-ink">
          {model.name}
        </p>

        <span
          className={cn(
            "font-mono text-xs font-medium whitespace-nowrap",
            isGraph
              ? "text-module-graph"
              : "text-primary",
          )}
        >
          AUC {model.auc.toFixed(3)}
        </span>

      </div>

      <div
        className="mt-2 h-2.5 overflow-hidden rounded-full bg-border-subtle"
        role="meter"
        aria-label={`${model.name} validation ROC-AUC`}
        aria-valuemin={0}
        aria-valuemax={1}
        aria-valuenow={model.auc}
      >

        <div
          className={cn(
            "h-full rounded-full",
            isGraph
              ? "bg-module-graph"
              : "bg-primary",
          )}
          style={{
            width: `${model.auc * 100}%`,
          }}
        />

      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-xs text-ink-secondary tabular-nums">

        <span>
          Recall: {model.recall.toFixed(1)}%
        </span>

        <span>
          F1: {model.f1.toFixed(3)}
        </span>

      </div>

    </div>
  );
}

// ================= DASHBOARD DETAILS =================

export default function OverviewDetails() {
  const completedSteps = checklist.filter(
    (item) => item.status === "completed",
  ).length;

  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,2.08fr)_minmax(0,1fr)]">

      {/* ================= LEFT COLUMN ================= */}

      <div className="min-w-0 space-y-6">

        {/* ================= MODEL PERFORMANCE ================= */}

        <Card>

          <CardHeader>

            <CardTitle className="text-lg">
              Model Performance Overview
            </CardTitle>

            <p className="text-xs leading-5 text-ink-secondary">
              Validation ROC-AUC &amp; Recall across IHD
              Predictive Modelling Study (synthetic
              demonstration metrics)
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-ink-secondary">

              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm bg-primary" />
                Conventional ML
              </span>

              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm bg-module-graph" />
                Patient Graph / GNN
              </span>

            </div>

          </CardHeader>

          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {models.map((model) => (
              <ModelPerformanceCard
                key={model.id}
                model={model}
              />
            ))}

          </CardContent>

        </Card>

        {/* ================= RECENT EXPERIMENTS ================= */}

        <Card className="gap-0 p-0">

          <CardHeader className="flex flex-wrap items-center justify-between gap-2 p-5">

            <CardTitle className="text-lg">
              Recent Experiments
            </CardTitle>

            <Button
              asChild
              variant="link"
              className="h-auto p-0"
            >
              <Link href="/predictive-intelligence/experiments">
                View all
              </Link>
            </Button>

          </CardHeader>

          <CardContent>

            <Table className="border-t border-border-subtle">

              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Model</TableHead>
                  <TableHead>Approach</TableHead>
                  <TableHead>Recall</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>

                {[...models].reverse().map((model) => (

                  <TableRow key={model.id}>

                    <TableCell className="font-mono text-xs whitespace-nowrap">
                      {model.id}
                    </TableCell>

                    <TableCell className="min-w-32 font-medium">
                      {model.name}
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          model.approach === "GNN"
                            ? "graph"
                            : "ml"
                        }
                      >
                        {model.approach}
                      </Badge>
                    </TableCell>

                    <TableCell className="whitespace-nowrap tabular-nums">
                      {model.recall.toFixed(1)}%
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          model.status === "Running"
                            ? "info"
                            : "success"
                        }
                        className="h-auto max-w-32 whitespace-normal px-2 py-1 text-left"
                      >
                        {model.status === "Running"
                          ? "Running (Epoch 42/60)"
                          : "Completed"}
                      </Badge>
                    </TableCell>

                  </TableRow>

                ))}

              </TableBody>

            </Table>

          </CardContent>

        </Card>

      </div>

      {/* ================= RIGHT COLUMN ================= */}

      <aside
        className="min-w-0 space-y-6"
        aria-label="Workspace progress and results"
      >

        {/* ================= GUIDED STUDY CHECKLIST ================= */}

        <Card>

          <CardHeader className="flex items-center justify-between gap-2">

            <CardTitle>
              Guided Study Checklist
            </CardTitle>

            <span className="font-mono text-xs font-medium text-primary">
              {completedSteps} / {checklist.length}
            </span>

          </CardHeader>

          <CardContent>

            <ul className="space-y-3">

              {checklist.map((item) => {

                const completed =
                  item.status === "completed";

                const current =
                  item.status === "current";

                const Icon = completed
                  ? CheckCircle2
                  : Circle;

                return (
                  <li
                    key={item.label}
                    className="flex items-start gap-2.5 text-sm leading-5"
                    aria-current={
                      current ? "step" : undefined
                    }
                  >

                    <Icon
                      size={16}
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 shrink-0",
                        completed
                          ? "text-success"
                          : current
                            ? "text-primary"
                            : "text-ink-muted",
                      )}
                    />

                    <span
                      className={
                        completed
                          ? "text-ink-secondary line-through"
                          : "text-ink"
                      }
                    >
                      <span className="sr-only">
                        {completed
                          ? "Completed: "
                          : current
                            ? "Current: "
                            : "Pending: "}
                      </span>
                      {item.label}
                    </span>

                  </li>
                );

              })}

            </ul>

          </CardContent>

        </Card>

        {/* ================= DATASET QUALITY SUMMARY ================= */}

        <Card>

          <CardHeader className="flex flex-wrap items-center justify-between gap-2">

            <CardTitle>
              Dataset Quality Summary
            </CardTitle>

            <Button
              asChild
              variant="link"
              className="h-auto p-0 text-xs"
            >
              <Link href="/data-management/dataset/quality-analysis/1">
                Inspect
              </Link>
            </Button>

          </CardHeader>

          <CardContent className="space-y-3">

            <div className="rounded-lg border border-border-subtle bg-surface-secondary p-3">

              <p className="text-sm font-medium text-ink">
                IHD Lifestyle and Symptom Dataset
              </p>

              <p className="mt-1 text-xs text-ink-secondary">
                2,000 synthetic records • 16 features
              </p>

            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">

              <span className="text-ink-secondary">
                Overall Quality Score
              </span>

              <Badge variant="success">
                94.2% Good
              </Badge>

            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">

              <span className="text-ink-secondary">
                Missing Values
              </span>

              <span className="font-medium tabular-nums">
                48 cells (0.15%)
              </span>

            </div>

          </CardContent>

        </Card>

        {/* ================= RECENT PREDICTIONS ================= */}

        <Card>

          <CardHeader>

            <CardTitle>
              Recent Predictions
            </CardTitle>

            <p className="text-xs text-ink-muted">
              Synthetic demo results
            </p>

          </CardHeader>

          <CardContent>

            <ul className="divide-y divide-border-subtle">

              {predictions.map((prediction) => (

                <li
                  key={prediction.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >

                  <div className="min-w-0">

                    <p className="font-mono text-xs font-medium text-ink">
                      {prediction.id}
                    </p>

                    <p className="mt-0.5 text-xs text-ink-secondary">
                      {prediction.model}
                    </p>

                  </div>

                  <Badge
                    variant={
                      prediction.positive
                        ? "warning"
                        : "success"
                    }
                  >
                    {prediction.positive
                      ? "Positive"
                      : "Negative"}{" "}
                    ({prediction.score.toFixed(2)})
                  </Badge>

                </li>

              ))}

            </ul>

          </CardContent>

        </Card>

      </aside>

    </div>
  );
}