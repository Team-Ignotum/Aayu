"use client";

import { useState } from "react";
import Link from "next/link";
import { Bot, Save } from "lucide-react";

import { LineChart } from "@/components/charts/LineChart";
import ModelEvaluationBreadcrumbs from "@/components/breadcrumbs/results-and-utilization/ModelEvaluationBreadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const rocData = [
  { threshold: "0.0", falsePositiveRate: 0, truePositiveRate: 0 },
  { threshold: "0.1", falsePositiveRate: 0.04, truePositiveRate: 0.45 },
  { threshold: "0.2", falsePositiveRate: 0.1, truePositiveRate: 0.7 },
  { threshold: "0.3", falsePositiveRate: 0.19, truePositiveRate: 0.85 },
  { threshold: "0.4", falsePositiveRate: 0.31, truePositiveRate: 0.94 },
  { threshold: "0.5", falsePositiveRate: 0.48, truePositiveRate: 0.99 },
  { threshold: "0.7", falsePositiveRate: 0.72, truePositiveRate: 1 },
  { threshold: "1.0", falsePositiveRate: 1, truePositiveRate: 1 },
];

const rocAuc = rocData.reduce((area, point, index) => {
  if (index === 0) return area;

  const previousPoint = rocData[index - 1];
  return (
    area +
    ((point.falsePositiveRate - previousPoint.falsePositiveRate) *
      (point.truePositiveRate + previousPoint.truePositiveRate)) /
      2
  );
}, 0);

const metrics = [
  {
    label: "Accuracy",
    value: "89.3%",
    detail: "268 of 300 validation patients classified correctly overall.",
  },
  {
    label: "Precision",
    value: "83.9%",
    detail: "99 of 118 patients flagged positive matched the positive label.",
  },
  {
    label: "Recall (Sensitivity)",
    value: "88.4%",
    detail: "Identified 99 of 112 positive IHD cases in the validation split.",
    emphasis: true,
  },
  {
    label: "Specificity",
    value: "89.9%",
    detail: "Correctly identified 169 of 188 negative validation records.",
  },
  {
    label: "F1-Score",
    value: "0.861",
    detail: "Harmonic mean of precision and recall.",
  },
  {
    label: "ROC-AUC",
    value: rocAuc.toFixed(3),
    detail: "Synthetic demonstration AUC calculated from the ROC points.",
  },
];

const confusionMatrix = [
  { label: "True Negative (TN)", value: "169", tone: "success" },
  { label: "False Positive (FP)", value: "19", tone: "warning" },
  { label: "False Negative (FN)", value: "13", tone: "error" },
  { label: "True Positive (TP)", value: "99", tone: "success" },
] as const;

export default function ModelEvaluationPage() {
  const [saved, setSaved] = useState(false);

  return (
    <main className="min-h-[calc(100dvh-48px)] bg-main-bg">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 p-4 sm:p-6 lg:p-8">
        <ModelEvaluationBreadcrumbs />
        <header className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-center">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <h1 className="text-[28px] leading-[34px] font-semibold text-ink">
                Model Evaluation Dashboard
              </h1>
              <Badge variant="graph">Validation Split (n = 300)</Badge>
            </div>
            <p className="text-sm leading-5 text-ink-secondary">
              Model: <span className="font-semibold">GCN v1.0</span>
              {" · "}Experiment: <span className="font-mono">EXP-003</span>
              {" · "}Synthetic demonstration metrics
            </p>
          </div>

          <div className="flex flex-wrap gap-2 xl:justify-end">
            <Button variant="outline" asChild>
              <Link href="/result-utilization/model-evaluation/detailed-analysis">
                Detailed Analysis
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/result-utilization/model-evaluation/model-comparison">
                Compare Models
              </Link>
            </Button>
            <Button onClick={() => setSaved(true)}>
              <Save aria-hidden="true" />
              {saved ? "Model Saved" : "Save Model"}
            </Button>
          </div>
        </header>

        <section
          aria-label="Evaluation metrics"
          className="grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {metrics.map((metric) => (
            <Card
              key={metric.label}
              className={`h-full gap-4 p-5 ${
                metric.emphasis ? "border-module-graph/40" : ""
              }`}
            >
              <div className="flex min-h-8 items-center justify-between gap-3">
                <h2
                  className={`text-[15px] leading-[22px] font-semibold ${
                    metric.emphasis ? "text-module-graph" : "text-ink"
                  }`}
                >
                  {metric.label}
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`Ask AI about ${metric.label}`}
                  className="text-module-ai hover:bg-module-ai-soft hover:text-on-module-ai-soft"
                  asChild
                >
                  <Link href="/intelligent-assistance">
                    <Bot aria-hidden="true" />
                    Ask AI
                  </Link>
                </Button>
              </div>
              <p
                className={`text-[32px] leading-[38px] font-semibold tabular-nums ${
                  metric.emphasis ? "text-module-graph" : "text-ink"
                }`}
              >
                {metric.value}
              </p>
              <p className="mt-auto min-h-10 text-sm leading-5 text-ink-secondary">
                {metric.detail}
              </p>
            </Card>
          ))}
        </section>

        <section
          id="detailed-analysis"
          aria-label="Detailed evaluation analysis"
          className="grid items-stretch gap-4 xl:grid-cols-2"
        >
          <Card className="h-full gap-5 p-5">
            <div>
              <h2 className="text-lg leading-[26px] font-semibold text-ink">
                Confusion Matrix
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                Validation split · 300 synthetic records
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {confusionMatrix.map((cell) => (
                <div
                  key={cell.label}
                  className={`flex min-h-32 flex-col items-center justify-center rounded-lg border p-4 ${
                    cell.tone === "success"
                      ? "border-success/30 bg-success-soft text-on-success-soft"
                      : cell.tone === "warning"
                        ? "border-warning/30 bg-warning-soft text-on-warning-soft"
                        : "border-error/30 bg-error-soft text-on-error-soft"
                  }`}
                >
                  <span className="text-center text-sm">{cell.label}</span>
                  <span className="mt-2 text-[32px] leading-[38px] font-semibold tabular-nums">
                    {cell.value}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <LineChart
            title="ROC Curve"
            description={`Synthetic demonstration points · trapezoidal AUC = ${rocAuc.toFixed(3)}`}
            data={rocData}
            xKey="falsePositiveRate"
            series={[
              {
                dataKey: "truePositiveRate",
                label: "True positive rate",
                color: "var(--color-module-graph)",
              },
            ]}
            height={320}
            className="h-full"
          />
        </section>

      </div>
    </main>
  );
}
