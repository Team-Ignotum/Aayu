"use client";

import { useState } from "react";
import { CheckCircle2, CircleDot, Clock3, XCircle } from "lucide-react";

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

import { models, type ModelId } from "../models";

type DemoRunStatus = "running" | "completed" | "failed" | "cancelled";

interface TrainingMonitorProps {
  selectedModelIds: ModelId[];
  experimentName: string;
  trialCount: number;
  strategy: string;
}

const demoTrials: {
  trial: string;
  modelId: ModelId;
  parameters: string;
  recall: string;
}[] = [
  {
    trial: "#14",
    modelId: "support-vector-machine",
    parameters: "C=2.5, rbf",
    recall: "83.2%",
  },
  {
    trial: "#15",
    modelId: "support-vector-machine",
    parameters: "C=1.5, linear",
    recall: "84.1%",
  },
  {
    trial: "#18",
    modelId: "random-forest",
    parameters: "trees=300, depth=8",
    recall: "86.5%",
  },
];

const demoStatuses: {
  id: DemoRunStatus;
  label: string;
  activeClass: string;
}[] = [
  {
    id: "running",
    label: "Running",
    activeClass: "border-transparent bg-primary-soft text-on-primary-soft",
  },
  {
    id: "completed",
    label: "Completed",
    activeClass: "border-transparent bg-success-soft text-on-success-soft",
  },
  {
    id: "failed",
    label: "Failed",
    activeClass: "border-transparent bg-error-soft text-on-error-soft",
  },
];

export default function TrainingMonitor({
  selectedModelIds,
  experimentName,
  trialCount,
  strategy,
}: TrainingMonitorProps) {
  const [status, setStatus] = useState<DemoRunStatus>("running");
  const orderedModels = [
    "random-forest",
    "support-vector-machine",
    "logistic-regression",
    "knn",
    "decision-tree",
    "multilayer-perceptron",
  ] as const;
  const selectedModels = orderedModels
    .filter((modelId) => selectedModelIds.includes(modelId))
    .map((modelId) => models.find((model) => model.id === modelId))
    .filter(
      (model): model is (typeof models)[number] => model !== undefined,
    );
  const completedModel = selectedModels[0];
  const activeModel = selectedModels[1] ?? selectedModels[0];
  const queuedModel = selectedModels[2];
  const trials = demoTrials.filter((trial) =>
    selectedModelIds.includes(trial.modelId),
  );
  const isRunning = status === "running";
  const progress =
    status === "completed" ? 100 : status === "failed" ? 42 : 68;
  const completedTrials =
    status === "completed"
      ? trialCount
      : status === "failed"
        ? Math.max(1, Math.round(trialCount * 0.42))
        : Math.max(1, Math.round(trialCount * 0.7));
  const activeModelName = activeModel?.name ?? "Selected algorithms";
  const statusLabel =
    status.charAt(0).toUpperCase() + status.slice(1);
  const timingLabel =
    status === "running"
      ? "Estimated remaining: 02m 04s"
      : status === "completed"
        ? "Demo run completed"
        : status === "failed"
          ? "Demo run stopped"
          : "Demo run cancelled";

  const logLines = [
    "[10:14:02] Fitted StandardScaler on training split",
    `[10:14:16] ${strategy}: ${trialCount} trials per model`,
    `[10:15:18] ${activeModelName} trial ${completedTrials}/${trialCount} — CV Recall: 0.832`,
    `[10:16:20] Demo run status: ${statusLabel}`,
  ];

  return (
    <main className="min-h-[calc(100dvh-48px)] bg-main-bg">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <header className="min-w-0 lg:flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-[28px] leading-8.5 font-semibold text-ink">
                Training Monitor
              </h1>
              <Badge
                variant={
                  status === "running"
                    ? "ml"
                    : status === "completed"
                      ? "success"
                      : status === "failed" || status === "cancelled"
                        ? "error"
                        : "secondary"
                }
              >
                {statusLabel} demo
              </Badge>
            </div>
            <p className="mt-1 text-sm leading-5 text-ink-secondary">
              {experimentName}
              <span className="px-1.5 text-ink-muted">•</span>
              Demo elapsed: 03m 18s
              <span className="px-1.5 text-ink-muted">•</span>
              {timingLabel}
            </p>
          </header>

          <div className="flex max-w-full shrink-0 flex-nowrap items-center gap-2 overflow-x-auto">
            <div
              role="group"
              aria-label="Demo run status"
              className="flex shrink-0 flex-nowrap gap-1"
            >
              {demoStatuses.map((demoStatus) => (
                <Button
                  key={demoStatus.id}
                  type="button"
                  size="sm"
                  variant="outline"
                  aria-pressed={status === demoStatus.id}
                  onClick={() => setStatus(demoStatus.id)}
                  className={
                    status === demoStatus.id
                      ? demoStatus.activeClass
                      : ""
                  }
                >
                  {demoStatus.label}
                </Button>
              ))}
            </div>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              disabled={!isRunning}
              onClick={() => setStatus("cancelled")}
            >
              <XCircle aria-hidden="true" />
              Cancel Job
            </Button>
          </div>
        </div>

        <p
          role="note"
          className="rounded-lg border border-info/20 bg-info-soft px-3 py-2 text-xs leading-4 text-on-info-soft"
        >
          Synthetic demo monitor only. Progress, resource usage, trial scores,
          and logs below are illustrative and do not represent a real training
          job.
        </p>

        <Card className="gap-3 p-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-semibold text-ink">
              Overall Progress: {progress}% ({completedTrials} / {trialCount} on{" "}
              {activeModelName})
            </p>
            <p className="flex items-center gap-1.5 text-[11px] text-ink-muted">
              <Clock3 size={12} aria-hidden="true" />
              CPU 74% • RAM 3.2 GB / 8 GB
            </p>
          </div>
          <div
            role="progressbar"
            aria-label="Demo training progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="h-2 overflow-hidden rounded-full bg-surface-secondary"
          >
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="grid gap-2 md:grid-cols-3">
            <StageCard
              label="Completed"
              modelName={completedModel?.name}
              detail={completedModel ? "Sample CV Recall: 86.5%" : "None yet"}
              variant="success"
            />
            <StageCard
              label="Active"
              modelName={activeModel?.name}
              detail={activeModel ? "Demo optimization in progress" : "No active model"}
              variant="info"
            />
            <StageCard
              label="Queued"
              modelName={queuedModel?.name}
              detail={queuedModel ? "Waiting for its turn" : "No additional models"}
              variant="secondary"
            />
          </div>
        </Card>

        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,1fr)]">
          <Card className="gap-0 p-0">
            <div className="border-b border-border-subtle px-4 py-3">
              <h2 className="text-sm font-semibold leading-5 text-ink">
                Recent Optimization Trials
              </h2>
            </div>
            <Table className="min-w-140">
              <TableHeader>
                <TableRow>
                  <TableHead>Trial</TableHead>
                  <TableHead>Algorithm</TableHead>
                  <TableHead>Key Params</TableHead>
                  <TableHead>CV Recall</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trials.length > 0 ? (
                  trials.map((trial) => {
                    const model = models.find(
                      (selectedModel) => selectedModel.id === trial.modelId,
                    );

                    return (
                      <TableRow key={trial.trial}>
                        <TableCell className="font-mono text-xs">
                          {trial.trial}
                        </TableCell>
                        <TableCell>{model?.abbreviation}</TableCell>
                        <TableCell className="font-mono text-xs">
                          {trial.parameters}
                        </TableCell>
                        <TableCell className="font-semibold text-on-success-soft">
                          {trial.recall}
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="h-20 text-center text-ink-muted"
                    >
                      No demo trials for the selected algorithms.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>

          <Card className="gap-3 p-4">
            <h2 className="text-sm font-semibold leading-5 text-ink">
              Training Logs
            </h2>
            <pre className="max-h-60 overflow-auto rounded-md border border-border-subtle bg-surface-secondary p-3 font-mono text-[11px] leading-5 text-ink-secondary">
              {logLines.map((line) => `${line}\n`).join("")}
            </pre>
          </Card>
        </div>
      </div>
    </main>
  );
}

function StageCard({
  label,
  modelName,
  detail,
  variant,
}: {
  label: string;
  modelName: string | undefined;
  detail: string;
  variant: "success" | "info" | "secondary";
}) {
  const colorClass =
    variant === "success"
      ? "bg-success-soft text-on-success-soft"
      : variant === "info"
        ? "bg-info-soft text-on-info-soft"
        : "bg-surface-secondary text-ink-secondary";

  return (
    <div className={`flex min-w-0 items-center gap-2 rounded-md px-3 py-2 ${colorClass}`}>
      {variant === "success" ? (
        <CheckCircle2 size={14} className="shrink-0" aria-hidden="true" />
      ) : variant === "info" ? (
        <CircleDot size={14} className="shrink-0" aria-hidden="true" />
      ) : null}
      <p className="min-w-0 truncate text-[11px] leading-4">
        <span className="font-semibold">{label}:</span>{" "}
        {modelName ? `${modelName} — ${detail}` : detail}
      </p>
    </div>
  );
}
