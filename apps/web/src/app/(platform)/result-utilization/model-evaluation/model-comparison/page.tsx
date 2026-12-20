import Link from "next/link";

import ModelEvaluationBreadcrumbs from "@/components/breadcrumbs/results-and-utilization/ModelEvaluationBreadcrumbs";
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

const models = [
  {
    name: "Random Forest v1.0",
    family: "Conventional ML",
    familyVariant: "ml",
    accuracy: "88.0%",
    precision: "85.1%",
    recall: "86.5%",
    f1Score: "0.858",
    rocAuc: "0.892",
    trainTime: "41s",
    complexity: "Medium",
  },
  {
    name: "Support Vector Machine v1.0",
    family: "Conventional ML",
    familyVariant: "ml",
    accuracy: "85.7%",
    precision: "82.6%",
    recall: "83.2%",
    f1Score: "0.829",
    rocAuc: "0.864",
    trainTime: "54s",
    complexity: "Medium",
  },
  {
    name: "GCN v1.0",
    family: "Graph / GNN",
    familyVariant: "graph",
    accuracy: "89.3%",
    precision: "83.9%",
    recall: "88.4%",
    f1Score: "0.861",
    rocAuc: "0.904",
    trainTime: "132s",
    complexity: "Higher",
  },
  {
    name: "GraphSAGE v1.0",
    family: "Graph / GNN",
    familyVariant: "graph",
    accuracy: "88.7%",
    precision: "85.3%",
    recall: "87.9%",
    f1Score: "0.866",
    rocAuc: "0.898",
    trainTime: "108s",
    complexity: "Higher",
  },
] as const;

export default function ModelComparisonPage() {
  return (
    <main className="min-h-[calc(100dvh-48px)] bg-main-bg">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 p-4 sm:p-6 lg:p-8">
        <ModelEvaluationBreadcrumbs modelComparison />

        <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-[28px] leading-[34px] font-semibold text-ink">
              Conventional ML vs. Graph Model Comparison
            </h1>
            <p className="mt-1 text-sm leading-5 text-ink-secondary">
              Compare predictive performance, runtime, and complexity across
              trained models (Validation Split, n = 300). Synthetic
              demonstration data.
            </p>
          </div>
          <Button className="shrink-0 self-start" asChild>
            <Link href="/result-utilization/model-evaluation/model-comparison/statistical-analysis">
              Run Statistical Comparison
            </Link>
          </Button>
        </header>

        <Card className="gap-0 p-0">
          <Table className="min-w-[900px]">
            <TableHeader>
              <TableRow>
                <TableHead>Model</TableHead>
                <TableHead>Family</TableHead>
                <TableHead>Accuracy</TableHead>
                <TableHead>Precision</TableHead>
                <TableHead>Recall</TableHead>
                <TableHead>F1-Score</TableHead>
                <TableHead>ROC-AUC</TableHead>
                <TableHead>Train Time</TableHead>
                <TableHead>Complexity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {models.map((model) => (
                <TableRow key={model.name}>
                  <TableCell className="min-w-40 font-medium text-ink">
                    {model.name}
                  </TableCell>
                  <TableCell>
                    <Badge variant={model.familyVariant}>{model.family}</Badge>
                  </TableCell>
                  <TableCell>{model.accuracy}</TableCell>
                  <TableCell>{model.precision}</TableCell>
                  <TableCell>{model.recall}</TableCell>
                  <TableCell>{model.f1Score}</TableCell>
                  <TableCell>{model.rocAuc}</TableCell>
                  <TableCell>{model.trainTime}</TableCell>
                  <TableCell>{model.complexity}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card className="gap-2 p-5">
          <h2 className="text-[15px] leading-[22px] font-semibold text-ink">
            Understanding Model Trade-Offs
          </h2>
          <p className="text-sm leading-5 text-ink-secondary">
            <span className="font-semibold text-ink">GCN v1.0</span> achieves
            slightly higher Recall (88.4% vs. 86.5%) in this synthetic
            validation run, while <span className="font-semibold text-ink">Random Forest v1.0</span>
            {" trains 3× faster, requires no graph construction step, and provides direct feature importance. "}
            Choose based on whether sensitivity or rapid interpretability is
            your priority.
          </p>
        </Card>
      </div>
    </main>
  );
}
