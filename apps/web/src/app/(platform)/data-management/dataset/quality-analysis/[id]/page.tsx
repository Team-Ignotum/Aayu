
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import {
  Bot,
  WandSparkles,
  AlertCircle,
} from "lucide-react";

// ================= SHARED UI COMPONENTS =================

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";

// ================= BREADCRUMB COMPONENT =================

import QualityAnalysisBreadcrumbs from "@/components/breadcrumbs/data-management/dataset/QualityAnalysisBreadcrumbs";

// ================= DATASET TYPES =================

type QualityIssue = {
  feature: string;
  issueType: string;
  affectedRecords: number;
  severity: "High" | "Medium" | "Low";
  recommendedAction: string;
};

type MissingFeature = {
  feature: string;
  records: number;
  percentage: number;
  color: string;
};

// ================= DATASET METADATA =================

const datasets: Record<
  string,
  {
    name: string;
    records: string;
  }
> = {
  "1": {
    name: "IHD Lifestyle and Symptom Dataset",
    records: "2,000",
  },
  "2": {
    name: "IHD Validation Holdout Cohort (Synthetic)",
    records: "400",
  },
  "3": {
    name: "Hypertension Baseline Survey",
    records: "1,450",
  },
};

// ================= MOCK QUALITY METRICS =================

const qualityMetrics = [
  {
    label: "Overall Data Quality",
    value: "94.2%",
    color: "text-on-success-soft",
  },
  {
    label: "Missing Values",
    value: "48",
    color: "text-on-warning-soft",
  },
  {
    label: "Duplicate Records",
    value: "4",
    color: "text-ink",
  },
  {
    label: "Invalid Values",
    value: "2",
    color: "text-error",
  },
  {
    label: "Class Balance",
    value: "62% / 38%",
    color: "text-ink",
  },
];

// ================= MISSING VALUES =================

const missingFeatures: MissingFeature[] = [
  {
    feature: "Exercise",
    records: 21,
    percentage: 1.05,
    color: "bg-warning",
  },
  {
    feature: "Diet",
    records: 15,
    percentage: 0.75,
    color: "bg-warning",
  },
  {
    feature: "Irregular Heartbeat",
    records: 12,
    percentage: 0.60,
    color: "bg-info",
  },
];

// ================= DETECTED QUALITY ISSUES =================

const qualityIssues: QualityIssue[] = [
  {
    feature: "Age",
    issueType: "Out-of-range value (>120)",
    affectedRecords: 2,
    severity: "High",
    recommendedAction: "Clamp or exclude invalid rows",
  },
  {
    feature: "Exercise",
    issueType: "Missing values",
    affectedRecords: 21,
    severity: "Medium",
    recommendedAction: "Impute with training-fold mode",
  },
  {
    feature: "All Columns",
    issueType: "Exact duplicate rows",
    affectedRecords: 4,
    severity: "Low",
    recommendedAction: "Remove duplicate records",
  },
];

// ================= SEVERITY BADGE =================

function SeverityBadge({
  severity,
}: {
  severity: QualityIssue["severity"];
}) {
  const variant =
    severity === "High"
      ? "error"
      : severity === "Medium"
        ? "warning"
        : "info";

  return (
    <Badge variant={variant}>
      {severity}
    </Badge>
  );
}

// ================= MAIN PAGE =================

export default function Page() {
  const params = useParams<{ id: string }>();

  const datasetId = params.id;

  const dataset = datasets[datasetId];

  // ================= STATE MANAGEMENT =================

  const [notice, setNotice] = useState("");

  // ================= FIX DATA ISSUES =================

  const handleFixIssues = () => {
    setNotice(
      "Data issue correction will be available after the Data Preparation screen is connected."
    );
  };

  // ================= EMPTY DATASET STATE =================

  if (!dataset || datasetId !== "1") {
    return (
      <div className="min-h-screen space-y-6 bg-main-bg p-6">

        {/* ================= BREADCRUMBS ================= */}

        <QualityAnalysisBreadcrumbs
          datasetId={datasetId}
        />

        <div>

          <h1 className="text-2xl font-semibold text-ink">
            Data Quality Analysis
          </h1>

          {dataset && (
            <p className="mt-1 text-sm text-ink-muted">
              {dataset.name}
            </p>
          )}

        </div>

        <Card className="items-center p-8 text-center">

          <AlertCircle
            size={30}
            className="text-ink-muted"
          />

          <h2 className="font-semibold text-ink">
            Quality Analysis Not Available
          </h2>

          <p className="text-sm text-ink-muted">
            Quality analysis results are not available
            for this dataset yet.
          </p>

          <Button variant="outline" asChild>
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

        <QualityAnalysisBreadcrumbs
          datasetId={datasetId}
        />

        {/* ================= PAGE TITLE ================= */}

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>

            <h1 className="text-2xl font-semibold text-ink">
              Data Quality Analysis
            </h1>

            <p className="mt-1 text-sm text-ink-muted">
              {dataset.name} ({dataset.records} synthetic records)
            </p>

          </div>

          {/* ================= FIX DATA ISSUES BUTTON ================= */}

          <Button
            type="button"
            onClick={handleFixIssues}
          >
            <WandSparkles data-icon="inline-start" />
            Fix Data Issues
          </Button>

        </div>

      </div>

      {/* ================= ACTION NOTICE ================= */}

      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-surface p-4 text-sm text-ink-secondary"
        >

          <span>{notice}</span>

          <Button
            variant="ghost"
            size="xs"
            onClick={() => setNotice("")}
          >
            Dismiss
          </Button>

        </div>
      )}

      {/* ================= QUALITY METRIC CARDS ================= */}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">

        {qualityMetrics.map((metric) => (

          <Card
            key={metric.label}
            className="gap-2 p-4"
          >

            <p className="text-xs font-medium text-ink-muted">
              {metric.label}
            </p>

            <p
              className={`font-semibold tabular-nums ${metric.label === "Class Balance" ? "text-xl" : "text-3xl"} ${metric.color}`}
            >
              {metric.value}
            </p>

          </Card>

        ))}

      </div>

      {/* ================= MISSING VALUES AND AI SUMMARY ================= */}

      <div className="grid items-stretch gap-5 lg:grid-cols-3">

        {/* ================= MISSING VALUES BY FEATURE ================= */}

        <Card className="min-w-0 lg:col-span-2">

          <CardHeader>

            <CardTitle>
              Missing Values by Feature
            </CardTitle>

          </CardHeader>

          <CardContent className="space-y-5">

            {missingFeatures.map((item) => (

              <div
                key={item.feature}
                className="space-y-2"
              >

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">

                  <span className="font-medium text-ink-secondary">
                    {item.feature}
                  </span>

                  <span className="tabular-nums text-ink-muted">
                    {item.records} records (
                    {item.percentage.toFixed(2)}%)
                  </span>

                </div>

                {/* Missing Value Distribution Bar */}

                <div
                  role="progressbar"
                  aria-label={`${item.feature} missing records`}
                  aria-valuemin={0}
                  aria-valuemax={48}
                  aria-valuenow={item.records}
                  className="h-2 overflow-hidden rounded-full bg-surface-secondary"
                >

                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${(item.records / 48) * 100}%`,
                    }}
                  />

                </div>

              </div>

            ))}

            <p className="text-xs text-ink-muted">
              Bars show each feature&apos;s share of the
              48 missing values.
            </p>

          </CardContent>

        </Card>

        {/* ================= AI QUALITY SUMMARY ================= */}

        <Card className="gap-4 border-success bg-success-soft text-on-success-soft">

          <CardHeader>

            <CardTitle className="flex items-center gap-2 text-on-success-soft">

              <Bot size={18} />

              AI Quality Summary

            </CardTitle>

          </CardHeader>

          <CardContent>

            <p className="text-sm leading-relaxed">

              Your dataset is in strong shape (94.2%).
              Only 48 cells are missing (&lt;0.2% overall),
              and the target classes (62% Negative,
              38% Positive) have mild imbalance that
              can be addressed during model training.

            </p>

            <p className="mt-3 text-xs">
              Sample quality summary.
            </p>

          </CardContent>

        </Card>

      </div>

      {/* ================= DETECTED QUALITY ISSUES ================= */}

      <Card className="min-w-0 gap-0 p-0">

        <CardHeader className="border-b border-border-subtle p-5">

          <CardTitle>
            Detected Quality Issues
          </CardTitle>

        </CardHeader>

        <CardContent className="p-0">

          <Table>

            {/* ================= TABLE HEADER ================= */}

            <TableHeader>

              <TableRow className="bg-surface-secondary">

                <TableHead className="px-4">
                  Feature
                </TableHead>

                <TableHead className="px-4">
                  Issue Type
                </TableHead>

                <TableHead className="px-4">
                  Affected Records
                </TableHead>

                <TableHead className="px-4">
                  Severity
                </TableHead>

                <TableHead className="px-4">
                  Recommended Action
                </TableHead>

              </TableRow>

            </TableHeader>

            {/* ================= TABLE BODY ================= */}

            <TableBody>

              {qualityIssues.map((issue) => (

                <TableRow
                  key={`${issue.feature}-${issue.issueType}`}
                >

                  <TableCell className="px-4 py-3 text-sm font-medium text-ink">
                    {issue.feature}
                  </TableCell>

                  <TableCell className="px-4 py-3 text-xs text-ink-secondary">
                    {issue.issueType}
                  </TableCell>

                  <TableCell className="px-4 py-3 text-xs tabular-nums text-ink-secondary">
                    {issue.affectedRecords}
                  </TableCell>

                  <TableCell className="px-4 py-3">

                    <SeverityBadge
                      severity={issue.severity}
                    />

                  </TableCell>

                  <TableCell className="whitespace-normal px-4 py-3 text-xs text-ink-secondary">
                    {issue.recommendedAction}
                  </TableCell>

                </TableRow>

              ))}

            </TableBody>

          </Table>

        </CardContent>

      </Card>

      {/* ================= SAMPLE DATA NOTICE ================= */}

      <p className="text-xs text-ink-muted">
        Demonstration quality analysis using synthetic
        sample results. Actual quality metrics will be
        retrieved through backend API integration.
      </p>

    </div>
  );
}
