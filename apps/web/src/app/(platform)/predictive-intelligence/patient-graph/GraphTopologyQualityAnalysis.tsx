import Link from "next/link";
import { Brain, Network } from "lucide-react";

import { GraphAnalysisBreadcrumbs } from "@/components/breadcrumbs/predictive-intelligence/patient-graph/GraphAnalysisBreadcrumbs";
import { BarChart } from "@/components/charts/BarChart";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoGraphAnalysis } from "@/lib/patient-graph-demo-data";
import { GraphConnectivityAnalysis } from "./GraphConnectivityAnalysis";
import { GraphValidationReadiness } from "./GraphValidationReadiness";

export function GraphTopologyQualityAnalysis() {
  return (
    <main className="min-h-[calc(100dvh-3rem)] bg-main-bg p-4 md:p-5">
      <div className="mx-auto max-w-[1440px] space-y-4">
        <GraphAnalysisBreadcrumbs />

        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight text-ink md:text-[28px]">
              Graph Topology &amp; Quality Analysis
            </h1>
            <p className="text-xs text-ink-secondary">
              Demo graph topology and quality summary · no graph analysis service
              is connected
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <Link href="/predictive-intelligence/patient-graph/generate/analysis/explorer">
                <Network aria-hidden="true" />
                Patient Graph Explorer
              </Link>
            </Button>
            <Button
              asChild
              className="bg-module-graph text-white"
            >
              <Link href="/predictive-intelligence/patient-graph/generate/analysis/configure">
                <Brain aria-hidden="true" />
                Train GNN on This Graph
              </Link>
            </Button>
          </div>
        </header>

        <p
          role="note"
          className="rounded-md border border-info/20 bg-info-soft px-3 py-2 text-xs text-on-info-soft"
        >
          Demonstration analysis only. Every metric and chart below is synthetic
          UI data, not a calculated result or a graph readiness guarantee.
        </p>

        <section
          aria-label="Illustrative graph topology metrics"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6"
        >
          {demoGraphAnalysis.metrics.map((metric) => (
            <Card key={metric.label} className="gap-1.5 p-3">
              <p className="text-xs text-ink-secondary">{metric.label}</p>
              <p className="text-lg font-semibold tabular-nums text-ink">
                {metric.value}
              </p>
            </Card>
          ))}
        </section>

        <section
          aria-label="Illustrative graph structural metrics"
          className="grid gap-3 sm:grid-cols-3"
        >
          {demoGraphAnalysis.structuralMetrics.map((metric) => (
            <Card key={metric.label} className="gap-1.5 p-3">
              <p className="text-xs text-ink-secondary">{metric.label}</p>
              <p className="text-lg font-semibold tabular-nums text-module-graph">
                {metric.value}
              </p>
              <p className="text-[11px] text-ink-muted">Demo value · not computed</p>
            </Card>
          ))}
        </section>

        <GraphConnectivityAnalysis />

        <div className="grid gap-4 xl:grid-cols-2">
          <BarChart
            data={demoGraphAnalysis.edgeWeights}
            xKey="similarity"
            series={[
              {
                dataKey: "share",
                label: "Illustrative edge share",
                color: "var(--color-module-graph)",
              },
            ]}
            height={220}
            title="Edge Weight (Similarity) Distribution"
            description="Synthetic distribution; edge weights were not calculated"
          />
          <BarChart
            data={demoGraphAnalysis.degrees}
            xKey="degree"
            series={[
              {
                dataKey: "patients",
                label: "Illustrative patient count",
                color: "var(--color-primary)",
              },
            ]}
            height={220}
            title="Node Degree Distribution"
            description="Synthetic degree bins; degree was not calculated"
          />
        </div>

        <GraphValidationReadiness />
      </div>
    </main>
  );
}
