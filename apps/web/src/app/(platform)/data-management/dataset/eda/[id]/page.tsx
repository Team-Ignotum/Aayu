
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import {
  Bot,
  AlertCircle,
} from "lucide-react";

// ================= SHARED UI COMPONENTS =================

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";

// ================= BREADCRUMB COMPONENT =================

import EDABreadcrumbs from "@/components/breadcrumbs/data-management/dataset/EDABreadcrumbs";

// ================= EDA TYPES =================

type AnalysisTab =
  | "numerical"
  | "categorical"
  | "correlation";

type DistributionItem = {
  label: string;
  negative: number;
  positive: number;
};

// ================= ANALYSIS TABS =================

const tabs: {
  id: AnalysisTab;
  label: string;
}[] = [
  {
    id: "numerical",
    label: "Numerical Features",
  },
  {
    id: "categorical",
    label: "Categorical Features",
  },
  {
    id: "correlation",
    label: "Correlation Matrix",
  },
];

// ================= NUMERICAL FEATURE DATA =================

const ageStatistics = [
  {
    label: "Mean Age",
    value: "54.3 yrs",
  },
  {
    label: "Median (IQR)",
    value: "55.0 (46–63)",
  },
  {
    label: "Std. Deviation",
    value: "11.4 yrs",
  },
  {
    label: "Range",
    value: "24 – 82 yrs",
  },
];

// ================= AGE DISTRIBUTION =================

const ageDistribution: DistributionItem[] = [
  {
    label: "24–34",
    negative: 90,
    positive: 30,
  },
  {
    label: "35–44",
    negative: 190,
    positive: 60,
  },
  {
    label: "45–54",
    negative: 350,
    positive: 130,
  },
  {
    label: "55–64",
    negative: 340,
    positive: 250,
  },
  {
    label: "65–74",
    negative: 210,
    positive: 220,
  },
  {
    label: "75–84",
    negative: 60,
    positive: 70,
  },
];

// ================= CATEGORICAL FEATURE DATA =================

const categoricalFeatures: Record<
  string,
  {
    label: string;
    distribution: DistributionItem[];
    summary: string;
  }
> = {
  diet: {
    label: "Diet",
    distribution: [
      {
        label: "Balanced",
        negative: 550,
        positive: 150,
      },
      {
        label: "Moderate",
        negative: 340,
        positive: 210,
      },
      {
        label: "High Sodium",
        negative: 210,
        positive: 240,
      },
      {
        label: "High Fat",
        negative: 140,
        positive: 160,
      },
    ],
    summary:
      "The illustrative distribution shows different proportions of positive and negative IHD outcomes across dietary categories. These associations do not establish clinical causation.",
  },

  exercise: {
    label: "Exercise",
    distribution: [
      {
        label: "Regular",
        negative: 620,
        positive: 180,
      },
      {
        label: "Low",
        negative: 380,
        positive: 270,
      },
      {
        label: "Sedentary",
        negative: 240,
        positive: 310,
      },
    ],
    summary:
      "In this illustrative distribution, the sedentary category has a higher proportion of positive IHD outcomes than the regular exercise category. Further analysis is required.",
  },

  fatigue: {
    label: "Fatigue",
    distribution: [
      {
        label: "No",
        negative: 840,
        positive: 260,
      },
      {
        label: "Yes",
        negative: 400,
        positive: 500,
      },
    ],
    summary:
      "The illustrative results show different IHD outcome proportions between records with and without fatigue. This is an exploratory association, not a clinical conclusion.",
  },

  irregular_heartbeat: {
    label: "Irregular Heartbeat",
    distribution: [
      {
        label: "No",
        negative: 950,
        positive: 326,
      },
      {
        label: "Yes",
        negative: 290,
        positive: 434,
      },
    ],
    summary:
      "The illustrative distribution shows a higher proportion of positive IHD outcomes among records with irregular heartbeat. Statistical association does not establish causation.",
  },

  dizziness: {
    label: "Dizziness",
    distribution: [
      {
        label: "No",
        negative: 900,
        positive: 360,
      },
      {
        label: "Yes",
        negative: 340,
        positive: 400,
      },
    ],
    summary:
      "The illustrative distribution compares IHD outcomes across records with and without dizziness. Further statistical validation is required.",
  },
};

// ================= CORRELATION MATRIX DATA =================

const correlationLabels = [
  "Age",
  "Fatigue",
  "Irregular Heartbeat",
  "Dizziness",
  "ihd_status",
];

const correlationValues = [
  [1.00, 0.32, 0.41, 0.25, 0.48],
  [0.32, 1.00, 0.38, 0.35, 0.42],
  [0.41, 0.38, 1.00, 0.44, 0.56],
  [0.25, 0.35, 0.44, 1.00, 0.36],
  [0.48, 0.42, 0.56, 0.36, 1.00],
];

// ================= STATISTICS CARD =================

function StatisticCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <Card className="gap-2 p-4">

      <p className="text-xs text-ink-muted">
        {label}
      </p>

      <p className="text-lg font-semibold tabular-nums text-ink">
        {value}
      </p>

    </Card>
  );
}

// ================= CHART SUMMARY COMPONENT =================

function ChartSummary({
  summary,
}: {
  summary: string;
}) {
  return (
    <Card className="gap-4 border-success bg-success-soft text-on-success-soft">

      <CardHeader>

        <CardTitle className="flex items-center gap-2 text-on-success-soft">

          <Bot
            size={18}
            className="shrink-0"
          />

          Plain-Language Chart Summary

        </CardTitle>

      </CardHeader>

      <CardContent className="space-y-3">

        <p className="text-sm leading-relaxed">
          {summary}
        </p>

        <p className="text-xs">
          Illustrative chart summary.
        </p>

      </CardContent>

    </Card>
  );
}

// ================= DISTRIBUTION CHART =================

function DistributionChart({
  data,
  title,
}: {
  data: DistributionItem[];
  title: string;
}) {
  const maxValue = Math.max(
    1,
    ...data.flatMap((item) => [
      item.negative,
      item.positive,
    ])
  );

  return (
    <Card className="min-w-0 lg:col-span-2">

      <CardHeader>

        <CardTitle>
          {title}
        </CardTitle>

        <CardDescription>
          Observed associations in synthetic data do not
          establish clinical causation.
        </CardDescription>

      </CardHeader>

      <CardContent className="space-y-5">

        {/* ================= CHART LEGEND ================= */}

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-ink-secondary">

          <div className="flex items-center gap-2">

            <span className="size-3 rounded-sm bg-primary" />

            Negative (0)

          </div>

          <div className="flex items-center gap-2">

            <span className="size-3 rounded-sm bg-module-graph" />

            Positive (1)

          </div>

        </div>

        {/* ================= DISTRIBUTION BARS ================= */}

        <div className="overflow-x-auto">

          <div
            role="img"
            aria-label={title}
            className="flex h-64 min-w-[360px] items-end justify-around gap-3 border-b border-border-subtle px-4"
          >

            {data.map((item) => (

              <div
                key={item.label}
                className="flex h-full min-w-0 flex-1 items-end justify-center gap-1"
              >

                {/* Negative Outcome */}

                <div
                  title={`${item.label}: ${item.negative} negative records`}
                  className="w-full max-w-10 rounded-t-sm bg-primary transition-opacity hover:opacity-80"
                  style={{
                    height: `${(item.negative / maxValue) * 90}%`,
                  }}
                />

                {/* Positive Outcome */}

                <div
                  title={`${item.label}: ${item.positive} positive records`}
                  className="w-full max-w-10 rounded-t-sm bg-module-graph transition-opacity hover:opacity-80"
                  style={{
                    height: `${(item.positive / maxValue) * 90}%`,
                  }}
                />

              </div>

            ))}

          </div>

          {/* ================= CHART LABELS ================= */}

          <div className="flex min-w-[360px] justify-around gap-3 px-4 pt-3">

            {data.map((item) => (

              <span
                key={item.label}
                className="min-w-0 flex-1 break-words text-center text-xs text-ink-muted"
              >
                {item.label}
              </span>

            ))}

          </div>

        </div>

        <p className="text-center text-xs text-ink-muted">
          Illustrative record counts by feature and IHD status
        </p>

      </CardContent>

    </Card>
  );
}

// ================= CORRELATION CELL STYLE =================

function getCorrelationStyle(value: number) {
  const strength = Math.abs(value);

  if (strength >= 0.8) {
    return "bg-primary text-on-primary";
  }

  if (strength >= 0.5) {
    return "bg-primary-soft text-on-primary-soft";
  }

  if (strength >= 0.3) {
    return "bg-info-soft text-on-info-soft";
  }

  return "bg-surface-secondary text-ink-secondary";
}

// ================= CORRELATION MATRIX COMPONENT =================

function CorrelationMatrix() {
  return (
    <Card className="min-w-0 lg:col-span-2">

      <CardHeader>

        <CardTitle>
          Feature Correlation Matrix
        </CardTitle>

        <CardDescription>
          Illustrative pairwise correlations for selected
          numerical and binary-encoded features.
        </CardDescription>

      </CardHeader>

      <CardContent className="space-y-5">

        <Table>

          <TableHeader>

            <TableRow>

              <TableHead>
                Feature
              </TableHead>

              {correlationLabels.map((label) => (

                <TableHead
                  key={label}
                  className="whitespace-normal text-center text-xs"
                >
                  {label}
                </TableHead>

              ))}

            </TableRow>

          </TableHeader>

          <TableBody>

            {correlationValues.map((row, rowIndex) => (

              <TableRow
                key={correlationLabels[rowIndex]}
              >

                <TableCell className="whitespace-normal text-xs font-medium text-ink">
                  {correlationLabels[rowIndex]}
                </TableCell>

                {row.map((value, columnIndex) => (

                  <TableCell
                    key={correlationLabels[columnIndex]}
                    className="p-1"
                  >

                    <div
                      className={`rounded-md px-3 py-4 text-center text-xs font-medium tabular-nums ${getCorrelationStyle(value)}`}
                    >
                      {value.toFixed(2)}
                    </div>

                  </TableCell>

                ))}

              </TableRow>

            ))}

          </TableBody>

        </Table>

        {/* ================= CORRELATION LEGEND ================= */}

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-ink-muted">

          <div className="flex items-center gap-2">

            <span className="size-3 rounded-sm bg-surface-secondary" />

            Weak

          </div>

          <div className="flex items-center gap-2">

            <span className="size-3 rounded-sm bg-info-soft" />

            Moderate

          </div>

          <div className="flex items-center gap-2">

            <span className="size-3 rounded-sm bg-primary-soft" />

            Higher

          </div>

          <div className="flex items-center gap-2">

            <span className="size-3 rounded-sm bg-primary" />

            Very High

          </div>

        </div>

      </CardContent>

    </Card>
  );
}

// ================= MAIN PAGE =================

export default function Page() {
  const params = useParams<{ id: string }>();

  const datasetId = params.id;

  // ================= STATE MANAGEMENT =================

  const [activeTab, setActiveTab] =
    useState<AnalysisTab>("numerical");

  const [categoricalFeature, setCategoricalFeature] =
    useState("diet");

  const selectedCategory =
    categoricalFeatures[categoricalFeature];

  // ================= EMPTY DATASET STATE =================

  if (datasetId !== "1") {
    return (
      <div className="min-h-screen space-y-6 bg-main-bg p-6">

        <EDABreadcrumbs
          datasetId={datasetId}
        />

        <div>

          <h1 className="text-2xl font-semibold text-ink">
            Exploratory Data Analysis
          </h1>

          <p className="mt-1 text-sm text-ink-muted">
            Inspect feature distributions and statistical
            associations.
          </p>

        </div>

        <Card className="items-center p-8 text-center">

          <AlertCircle
            size={30}
            className="text-ink-muted"
          />

          <h2 className="font-semibold text-ink">
            Exploratory Analysis Not Available
          </h2>

          <p className="text-sm text-ink-muted">
            Exploratory analysis results are not available
            for this dataset yet.
          </p>

          <Button
            variant="outline"
            asChild
          >
            <Link
              href={`/data-management/dataset/preview/${datasetId}`}
            >
              Back to Dataset Preview
            </Link>
          </Button>

        </Card>

      </div>
    );
  }

  // ================= PAGE UI =================

  return (
    <div className="min-h-screen space-y-6 bg-main-bg p-6">

      {/* ================= PAGE HEADING ================= */}

      <div className="space-y-3">

        {/* ================= BREADCRUMBS ================= */}

        <EDABreadcrumbs
          datasetId={datasetId}
        />

        <div className="flex flex-wrap items-center justify-between gap-4">

          {/* ================= PAGE TITLE ================= */}

          <div>

            <h1 className="text-2xl font-semibold text-ink">
              Exploratory Data Analysis
            </h1>

            <p className="mt-1 text-sm text-ink-muted">
              Inspect feature distributions, descriptive
              statistics, and statistical associations.
            </p>

          </div>

          {/* ================= FEATURE AND TARGET ================= */}

          <div className="flex flex-wrap items-center gap-3">

            {/* Numerical Feature Selection */}

            {activeTab === "numerical" && (

              <Select value="age">

                <SelectTrigger
                  className="w-[200px]"
                  aria-label="Select numerical feature"
                >

                  <SelectValue />

                </SelectTrigger>

                <SelectContent>

                  <SelectItem value="age">
                    Feature: Age (Numeric)
                  </SelectItem>

                </SelectContent>

              </Select>

            )}

            {/* Categorical Feature Selection */}

            {activeTab === "categorical" && (

              <Select
                value={categoricalFeature}
                onValueChange={setCategoricalFeature}
              >

                <SelectTrigger
                  className="w-[240px]"
                  aria-label="Select categorical feature"
                >

                  <SelectValue />

                </SelectTrigger>

                <SelectContent>

                  {Object.entries(categoricalFeatures).map(
                    ([key, feature]) => (

                      <SelectItem
                        key={key}
                        value={key}
                      >
                        Feature: {feature.label}
                      </SelectItem>

                    )
                  )}

                </SelectContent>

              </Select>

            )}

            {/* Target Column */}

            <Badge
              variant="outline"
              className="bg-surface px-3 py-2"
            >

              Target:

              <span className="ml-1 font-mono text-primary">
                ihd_status
              </span>

            </Badge>

          </div>

        </div>

      </div>

      {/* ================= ANALYSIS TABS ================= */}

      <div className="flex flex-wrap items-center gap-6 border-b border-border-subtle">

        {tabs.map((tab) => (

          <button
            key={tab.id}
            type="button"
            aria-pressed={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`border-b-2 pb-3 text-sm font-medium transition-colors ${activeTab === tab.id ? "border-primary text-primary" : "border-transparent text-ink-muted hover:text-ink"}`}
          >
            {tab.label}
          </button>

        ))}

      </div>

      {/* ================= NUMERICAL FEATURES ================= */}

      {activeTab === "numerical" && (

        <div className="space-y-6">

          {/* ================= STATISTICS CARDS ================= */}

          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">

            {ageStatistics.map((statistic) => (

              <StatisticCard
                key={statistic.label}
                label={statistic.label}
                value={statistic.value}
              />

            ))}

          </div>

          {/* ================= HISTOGRAM AND SUMMARY ================= */}

          <div className="grid items-stretch gap-5 lg:grid-cols-3">

            <DistributionChart
              data={ageDistribution}
              title="Age Distribution by IHD Status (Histogram)"
            />

            <ChartSummary
              summary="In this illustrative synthetic cohort, the 55–74 age brackets show a higher proportion of positive ihd_status records than the younger age brackets. Statistical correlation in exploratory plots does not imply causation."
            />

          </div>

        </div>

      )}

      {/* ================= CATEGORICAL FEATURES ================= */}

      {activeTab === "categorical" && (

        <div className="space-y-6">

          {/* ================= CATEGORICAL STATISTICS ================= */}

          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">

            <StatisticCard
              label="Selected Feature"
              value={selectedCategory.label}
            />

            <StatisticCard
              label="Unique Categories"
              value={String(
                selectedCategory.distribution.length
              )}
            />

            <StatisticCard
              label="Illustrative Records"
              value={selectedCategory.distribution
                .reduce(
                  (total, item) =>
                    total + item.negative + item.positive,
                  0
                )
                .toLocaleString()}
            />

            <StatisticCard
              label="Feature Type"
              value="Categorical"
            />

          </div>

          {/* ================= CATEGORY CHART AND SUMMARY ================= */}

          <div className="grid items-stretch gap-5 lg:grid-cols-3">

            <DistributionChart
              data={selectedCategory.distribution}
              title={`${selectedCategory.label} Distribution by IHD Status`}
            />

            <ChartSummary
              summary={selectedCategory.summary}
            />

          </div>

        </div>

      )}

      {/* ================= CORRELATION MATRIX ================= */}

      {activeTab === "correlation" && (

        <div className="grid items-stretch gap-5 lg:grid-cols-3">

          <CorrelationMatrix />

          <ChartSummary
            summary="The illustrative correlation matrix shows positive associations between selected features and the IHD prediction target. Irregular Heartbeat has the highest displayed correlation with ihd_status among the selected predictors. Correlation does not establish causation or clinical significance."
          />

        </div>

      )}

    </div>
  );
}
