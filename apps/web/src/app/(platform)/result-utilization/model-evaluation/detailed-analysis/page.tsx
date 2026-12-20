import ModelEvaluationBreadcrumbs from "@/components/breadcrumbs/results-and-utilization/ModelEvaluationBreadcrumbs";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const classPerformance = [
  {
    className: "0 (Negative)",
    precision: "92.9%",
    recall: "89.9%",
    f1Score: "0.914",
    support: "188",
  },
  {
    className: "1 (Positive IHD)",
    precision: "83.9%",
    recall: "88.4%",
    f1Score: "0.861",
    support: "112",
  },
];

export default function DetailedModelAnalysisPage() {
  return (
    <main className="min-h-[calc(100dvh-48px)] bg-main-bg">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 p-4 sm:p-6 lg:p-8">
        <ModelEvaluationBreadcrumbs detailedAnalysis />

        <header className="flex flex-col gap-2">
          <h1 className="text-[28px] leading-[34px] font-semibold text-ink">
            Detailed Error &amp; Threshold Analysis
          </h1>
          <p className="text-sm leading-5 text-ink-secondary">
            GCN v1.0 (EXP-003)
            {" · "}Validation Split (n = 300)
            {" · "}Decision Threshold: 0.50
          </p>
        </header>

        <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(320px,1fr)]">
          <Card className="gap-0 p-0">
            <div className="border-b border-border-subtle px-5 py-4">
              <h2 className="text-[15px] leading-[22px] font-semibold text-ink">
                Class-Specific Performance
              </h2>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Class</TableHead>
                  <TableHead>Precision</TableHead>
                  <TableHead>Recall</TableHead>
                  <TableHead>F1-Score</TableHead>
                  <TableHead>Support</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {classPerformance.map((row) => (
                  <TableRow key={row.className}>
                    <TableCell className="font-medium text-ink">
                      {row.className}
                    </TableCell>
                    <TableCell>{row.precision}</TableCell>
                    <TableCell>{row.recall}</TableCell>
                    <TableCell>{row.f1Score}</TableCell>
                    <TableCell>{row.support}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>

          <Card className="gap-3 p-5">
            <h2 className="text-[15px] leading-[22px] font-semibold text-ink">
              Misclassification Breakdown
            </h2>
            <p className="text-xs leading-4 text-ink-secondary">
              <span className="font-semibold text-ink">13 False Negatives</span>
              {" occurred primarily in younger synthetic records (Age 35–44) "}
              without Irregular Heartbeat reported. Adjusting the decision
              threshold to <span className="font-semibold text-ink">0.42</span>
              {" increases Recall to 91.1% while lowering Precision to 80.3%."}
            </p>
            <div
              role="note"
              className="rounded-lg border border-info/30 bg-info-soft p-3 text-xs leading-4 text-on-info-soft"
            >
              Note: Global feature attribution is omitted for GCN v1.0 because
              node-level graph explanations require dedicated subgraph
              attribution rather than tabular SHAP values.
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
