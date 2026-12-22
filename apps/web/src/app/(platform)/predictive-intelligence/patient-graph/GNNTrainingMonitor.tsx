"use client";

import Link from "next/link";
import { ArrowRight, Brain, ChartLine } from "lucide-react";

import { GNNTrainingMonitorBreadcrumbs } from "@/components/breadcrumbs/predictive-intelligence/patient-graph/GNNTrainingMonitorBreadcrumbs";
import { LineChart } from "@/components/charts/LineChart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { usePatientGraphGnnConfiguration } from "@/hooks/usePatientGraphGnnConfiguration";
import {
  demoTrainingChartData,
  demoTrainingMetrics,
  demoTrainingRunSummary,
} from "@/lib/patient-graph-demo-data";
import { GNNTrainingRunPanels } from "./GNNTrainingRunPanels";

const trainingPipeline = [
  "Patient Features",
  "Similarity Calculation",
  "Graph Construction",
  "Message Passing",
  "Node Embeddings",
  "Classification",
];

export function GNNTrainingMonitor() {
  const savedConfiguration = usePatientGraphGnnConfiguration();
  const architectureName =
    savedConfiguration?.configuration.architecture.toUpperCase() ?? "GNN";
  const graphSummary = savedConfiguration
    ? `${savedConfiguration.graphName} ${savedConfiguration.graphVersion}`
    : "Demo graph configuration";
  const modelParameters = savedConfiguration
    ? `${architectureName} · ${savedConfiguration.configuration.learningStrategy} · LR ${savedConfiguration.configuration.common.learningRate} · Dropout ${savedConfiguration.configuration.common.dropout}`
    : "Select a model configuration to show its demo summary";

  return (
    <main className="min-h-[calc(100dvh-3rem)] bg-main-bg p-4 md:p-5">
      <div className="mx-auto max-w-[1440px] space-y-4">
        <GNNTrainingMonitorBreadcrumbs />

        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold tracking-tight text-ink md:text-[28px]">
                GNN Training Monitor
              </h1>
              <Badge variant="info">
                Demo Complete · {demoTrainingRunSummary.completedEpochs} /{" "}
                {demoTrainingRunSummary.completedEpochs} Epochs
              </Badge>
            </div>
            <p className="text-xs text-ink-secondary">
              EXP-DEMO-004 · {architectureName} on {graphSummary}
            </p>
          </div>
          <Button asChild className="bg-module-graph text-white">
            <Link href="/predictive-intelligence/patient-graph/generate/analysis/configure/training/register">
              Register Trained Model
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </header>

        <Card className="gap-3 p-4">
          <h2 className="text-xs font-semibold text-ink">
            Graph Learning Pipeline
          </h2>
          <ol
            aria-label="Graph learning pipeline stages"
            className="flex flex-wrap items-center gap-2"
          >
            {trainingPipeline.map((stage, index) => (
              <li key={stage} className="flex items-center gap-2">
                <span
                  aria-current={index === 3 ? "step" : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] ${
                    index === 3
                      ? "border-module-graph bg-module-graph text-white"
                      : "border-border-subtle bg-surface-secondary text-ink-secondary"
                  }`}
                >
                  {index === 3 && (
                    <Brain className="size-3" aria-hidden="true" />
                  )}
                  {stage}
                  {index === 3 && <span className="sr-only">(active)</span>}
                </span>
                {index < trainingPipeline.length - 1 && (
                  <ArrowRight
                    className="size-3 text-ink-muted"
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>
        </Card>

        <section
          aria-label="Training metrics"
          className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
        >
          {demoTrainingMetrics.map((metric) => (
            <Card key={metric.label} className="gap-2 p-4">
              <p className="text-xs text-ink-secondary">{metric.label}</p>
              <p
                className={`font-semibold tabular-nums ${
                  metric.label === "Early Stopping"
                    ? "text-sm text-ink"
                    : `text-2xl ${
                        metric.emphasis
                          ? "text-module-graph"
                          : metric.success
                            ? "text-success"
                            : "text-ink"
                      }`
                }`}
              >
                {metric.value}
              </p>
            </Card>
          ))}
        </section>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.8fr)_minmax(280px,0.9fr)]">
          <LineChart
            data={demoTrainingChartData}
            xKey="epoch"
            series={[
              {
                dataKey: "trainingLoss",
                label: "Training Loss",
                color: "var(--color-primary)",
              },
              {
                dataKey: "validationLoss",
                label: "Validation Loss",
                color: "var(--color-module-graph)",
              },
            ]}
            height={220}
            title="Training & Validation Loss by Epoch"
            description="Illustrative loss values across the demo training run."
          />

          <Card className="gap-4 p-4">
            <div className="flex items-center gap-2">
              <ChartLine
                className="size-4 text-module-graph"
                aria-hidden="true"
              />
              <h2 className="text-sm font-semibold text-ink">
                Parameter Separation
              </h2>
            </div>
            <div className="space-y-3">
              <ParameterSummary
                title="Graph Construction Params"
                detail="Cosine · KNN (k=8) · prepared dataset demo"
              />
              <ParameterSummary
                title="GNN Model Params"
                detail={modelParameters}
                highlighted
              />
            </div>
          </Card>
        </div>

        <GNNTrainingRunPanels />

        <p
          role="note"
          className="rounded-md border border-info/20 bg-info-soft px-3 py-2 text-xs text-on-info-soft"
        >
          Demonstration monitor only. No GNN training is running; all progress,
          loss, checkpoint references, and recall values shown here are
          illustrative. The registration flow does not save model artifacts.
        </p>
      </div>
    </main>
  );
}

function ParameterSummary({
  title,
  detail,
  highlighted = false,
}: {
  title: string;
  detail: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`space-y-1 rounded-lg border p-3 ${
        highlighted
          ? "border-module-graph/20 bg-module-graph-soft text-on-module-graph-soft"
          : "border-border-subtle bg-surface-secondary text-ink-secondary"
      }`}
    >
      <h3 className="text-xs font-medium">{title}</h3>
      <p className="text-xs leading-4">{detail}</p>
    </div>
  );
}
