"use client";

import { useState } from "react";
import { Bot } from "lucide-react";

import ModelEvaluationBreadcrumbs from "@/components/breadcrumbs/results-and-utilization/ModelEvaluationBreadcrumbs";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const comparisons = {
  "gcn-rf": {
    label: "GCN v1.0 vs. Random Forest v1.0 (EXP-003 vs. EXP-001)",
    modelA: "GCN v1.0",
    modelB: "Random Forest v1.0",
  },
  "gcn-graphsage": {
    label: "GCN v1.0 vs. GraphSAGE v1.0 (EXP-003 vs. EXP-004)",
    modelA: "GCN v1.0",
    modelB: "GraphSAGE v1.0",
  },
  "gcn-svm": {
    label: "GCN v1.0 vs. Support Vector Machine v1.0 (EXP-003 vs. EXP-002)",
    modelA: "GCN v1.0",
    modelB: "Support Vector Machine v1.0",
  },
} as const;

type ComparisonKey = keyof typeof comparisons;

const testLabel = "McNemar’s Paired Test (Holm-Bonferroni)";

const results = [
  { label: "Test Statistic (χ²)", value: "4.30", tone: "text-ink" },
  { label: "Raw p-value", value: "0.038", tone: "text-ink" },
  { label: "Adjusted p-value", value: "0.076", tone: "text-on-warning-soft" },
  { label: "95% CI (Difference)", value: "[-0.4%, +4.2%]", tone: "text-ink" },
  {
    label: "Statistical Decision",
    value: "Fail to reject null hypothesis",
    tone: "text-on-warning-soft",
  },
];

export default function StatisticalAnalysisPage() {
  const [comparison, setComparison] = useState<ComparisonKey>("gcn-rf");
  const [test, setTest] = useState("mcnemar-holm");
  const selectedComparison = comparisons[comparison];
  const hasExampleResults = comparison === "gcn-rf" && test === "mcnemar-holm";

  return (
    <main className="min-h-[calc(100dvh-48px)] bg-main-bg">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 p-4 sm:p-6 lg:p-8">
        <ModelEvaluationBreadcrumbs statisticalAnalysis />

        <header className="flex flex-col gap-1">
          <h1 className="text-[28px] leading-[34px] font-semibold text-ink">
            Statistical Analysis &amp; Hypothesis Testing
          </h1>
          <p className="text-sm leading-5 text-ink-secondary">
            Illustrative statistical comparison on synthetic validation
            observations (n = 300, α = 0.05).
          </p>
        </header>

        <Card className="grid gap-4 p-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_260px] lg:items-start">
          <div className="flex min-w-0 flex-col gap-1.5">
            <label htmlFor="hypothesis-category" className="text-[13px] leading-[18px] font-medium text-ink">
              Hypothesis Category
            </label>
            <Select
              value={comparison}
              onValueChange={(value) => setComparison(value as ComparisonKey)}
            >
              <SelectTrigger id="hypothesis-category" className="h-9 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(comparisons).map(([value, item]) => (
                  <SelectItem key={value} value={value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex min-w-0 flex-col gap-1.5">
            <label htmlFor="statistical-test" className="text-[13px] leading-[18px] font-medium text-ink">
              Statistical Test
            </label>
            <Select value={test} onValueChange={setTest}>
              <SelectTrigger id="statistical-test" className="h-9 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mcnemar-holm">{testLabel}</SelectItem>
                <SelectItem value="exact-mcnemar">Exact McNemar Test</SelectItem>
                <SelectItem value="paired-bootstrap">Paired Bootstrap (95% CI)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-lg border border-border-subtle bg-surface-secondary p-3 text-xs leading-4 text-ink-secondary">
            <p>
              <span className="font-semibold text-ink">H₀:</span> No difference
              in validation Recall between {selectedComparison.modelA} and{" "}
              {selectedComparison.modelB}.
            </p>
            <p className="mt-1">
              <span className="font-semibold text-ink">H₁:</span> Validation
              Recall differs between the two models.
            </p>
          </div>
        </Card>

        {hasExampleResults ? (
          <>
            <section
              aria-label="Statistical test results"
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5"
            >
              {results.map((result) => (
                <Card
                  key={result.label}
                  className={`gap-2 p-4 ${
                    result.label === "Statistical Decision"
                      ? "border-warning/40"
                      : ""
                  }`}
                >
                  <p className="text-xs leading-4 text-ink-muted">{result.label}</p>
                  <p className={`text-lg leading-[26px] font-semibold ${result.tone}`}>
                    {result.value}
                  </p>
                </Card>
              ))}
            </section>

            <Card className="gap-2 border-module-ai/30 bg-module-ai-soft p-4 text-on-module-ai-soft">
              <h2 className="flex items-center gap-2 text-[15px] leading-[22px] font-semibold">
                <Bot size={16} aria-hidden="true" />
                Plain-Language Statistical Interpretation
              </h2>
              <p className="text-sm leading-5">
                Although GCN v1.0 shows a +1.9% higher Recall in this synthetic
                sample (88.4% vs. 86.5%), after correcting for multiple
                comparisons (adjusted p = 0.076 &gt; 0.05), we fail to reject the
                null hypothesis. Statistical significance does not automatically
                imply practical clinical importance—both models perform
                comparably here.
              </p>
              <p className="text-xs leading-4">
                Demonstration values only. This example is not based on a live
                statistical test or clinical validation.
              </p>
            </Card>
          </>
        ) : (
          <div
            role="status"
            className="rounded-lg border border-info/30 bg-info-soft px-4 py-3 text-sm leading-5 text-on-info-soft"
          >
            Results for this selection aren’t available in the synthetic demo.
            Valid statistical testing requires per-record predictions for the
            selected models on the same validation cases.
          </div>
        )}
      </div>
    </main>
  );
}
