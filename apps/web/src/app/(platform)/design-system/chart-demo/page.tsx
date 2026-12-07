"use client";

import { BarChart } from "@/components/charts/BarChart";
import { LineChart } from "@/components/charts/LineChart";
import { AreaChart } from "@/components/charts/AreaChart";
import { PieChart } from "@/components/charts/PieChart";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type ChartRecord = Record<string, string | number>;

// Illustrative synthetic data only.
const modelPerformance: ChartRecord[] = [
  { model: "Logistic Reg.", accuracy: 76, precision: 74, recall: 78 },
  { model: "SVM", accuracy: 79, precision: 78, recall: 80 },
  { model: "KNN", accuracy: 75, precision: 73, recall: 77 },
  { model: "Decision Tree", accuracy: 78, precision: 76, recall: 79 },
  { model: "Random Forest", accuracy: 83, precision: 81, recall: 88 },
];

const trainingPerformance: ChartRecord[] = [
  { epoch: "1", accuracy: 62, loss: 0.72 },
  { epoch: "2", accuracy: 67, loss: 0.64 },
  { epoch: "3", accuracy: 71, loss: 0.56 },
  { epoch: "4", accuracy: 74, loss: 0.49 },
  { epoch: "5", accuracy: 77, loss: 0.43 },
  { epoch: "6", accuracy: 79, loss: 0.38 },
  { epoch: "7", accuracy: 81, loss: 0.34 },
  { epoch: "8", accuracy: 83, loss: 0.29 },
];

const datasetGrowth: ChartRecord[] = [
  { month: "Jan", records: 420 },
  { month: "Feb", records: 580 },
  { month: "Mar", records: 760 },
  { month: "Apr", records: 940 },
  { month: "May", records: 1120 },
  { month: "Jun", records: 1380 },
  { month: "Jul", records: 1590 },
  { month: "Aug", records: 1840 },
];

const riskDistribution: ChartRecord[] = [
  { category: "Low Risk", patients: 540 },
  { category: "Moderate Risk", patients: 290 },
  { category: "High Risk", patients: 120 },
  { category: "Very High Risk", patients: 50 },
];

const chartColors = {
  primary: "var(--color-chart-1)",
  purple: "var(--color-chart-2)",
  teal: "var(--color-chart-3)",
  amber: "var(--color-chart-4)",
  success: "var(--color-chart-5)",
};

export default function ChartDemoPage() {
  return (
    <main className="space-y-6 p-6">
      {/* Page heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold text-ink">Chart Components</h1>
          <p className="max-w-2xl text-sm text-ink-muted">
            A demonstration of Aayu&apos;s reusable data visualization components for
            machine learning, healthcare analytics and experiments.
          </p>
        </div>

        <Badge variant="secondary">Component Showcase</Badge>
      </div>

      {/* Synthetic data notice */}
      <div className="rounded-lg border border-border-subtle bg-surface-secondary px-4 py-3">
        <p className="text-xs leading-5 text-ink-secondary">
          <strong>Demonstration data:</strong> All values on this page are
          illustrative synthetic data. They do not represent actual patients,
          clinical outcomes or production model results.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          label="Models Compared"
          value="5"
          description="Illustrative ML models"
        />
        <SummaryCard
          label="Best Accuracy"
          value="83%"
          description="Random Forest example"
        />
        <SummaryCard
          label="Training Epochs"
          value="8"
          description="Illustrative training run"
        />
        <SummaryCard
          label="Dataset Records"
          value="1,840"
          description="Illustrative dataset growth"
        />
      </div>

      {/* Model performance */}
      <section className="space-y-3">
        <div>
          <h2 className="text-base font-semibold text-ink">
            Model Performance
          </h2>
          <p className="text-xs text-ink-muted">
            Compare accuracy, precision and recall across different models.
          </p>
        </div>

        <BarChart
          title="Model Evaluation Comparison"
          description="Performance metrics shown as percentages"
          data={modelPerformance}
          xKey="model"
          series={[
            {
              dataKey: "accuracy",
              label: "Accuracy",
              color: chartColors.primary,
            },
            {
              dataKey: "precision",
              label: "Precision",
              color: chartColors.purple,
            },
            {
              dataKey: "recall",
              label: "Recall",
              color: chartColors.teal,
            },
          ]}
          height={340}
        />
      </section>

      {/* Training and growth */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <LineChart
          title="Training Accuracy"
          description="Illustrative accuracy progression over training epochs"
          data={trainingPerformance}
          xKey="epoch"
          series={[
            {
              dataKey: "accuracy",
              label: "Accuracy (%)",
              color: chartColors.primary,
            },
          ]}
          height={300}
        />

        <AreaChart
          title="Dataset Growth"
          description="Illustrative record growth over eight months"
          data={datasetGrowth}
          xKey="month"
          series={[
            {
              dataKey: "records",
              label: "Records",
              color: chartColors.teal,
            },
          ]}
          height={300}
        />
      </section>

      {/* Patient distribution */}
      <section className="space-y-3">
        <div>
          <h2 className="text-base font-semibold text-ink">
            Patient Risk Distribution
          </h2>
          <p className="text-xs text-ink-muted">
            Illustrative distribution across four risk categories.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <PieChart
            title="Risk Category Breakdown"
            description="Synthetic patient distribution"
            data={riskDistribution}
            nameKey="category"
            valueKey="patients"
            height={320}
          />

          <Card>
            <CardContent className="space-y-5 p-5">
              <div>
                <h3 className="text-sm font-semibold text-ink">
                  Risk Category Summary
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  Illustrative patient counts and proportions.
                </p>
              </div>

              {riskDistribution.map((item, index) => {
                const total = riskDistribution.reduce(
                  (sum, record) => sum + Number(record.patients),
                  0,
                );

                const percentage = (
                  (Number(item.patients) / total) *
                  100
                ).toFixed(1);

                const colors = [
                  chartColors.teal,
                  chartColors.primary,
                  chartColors.amber,
                  "var(--color-error)",
                ];

                return (
                  <div key={String(item.category)} className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span
                          className="size-2.5 rounded-full"
                          style={{ backgroundColor: colors[index] }}
                        />
                        <span className="text-sm text-ink-secondary">
                          {item.category}
                        </span>
                      </div>

                      <span className="text-sm font-medium tabular-nums text-ink">
                        {Number(item.patients).toLocaleString()} ({percentage}%)
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-surface-secondary">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: colors[index],
                        }}
                      />
                    </div>
                  </div>
                );
              })}

              <p className="border-t border-border-subtle pt-4 text-xs text-ink-muted">
                Total illustrative records: 1,000
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}

function SummaryCard({
  label,
  value,
  description,
}: {
  label: string;
  value: string;
  description: string;
}) {
  return (
    <Card>
      <CardContent className="space-y-2 p-4">
        <p className="text-xs font-medium text-ink-muted">{label}</p>
        <p className="text-2xl font-semibold tabular-nums text-ink">{value}</p>
        <p className="text-xs text-ink-muted">{description}</p>
      </CardContent>
    </Card>
  );
}
