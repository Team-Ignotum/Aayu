
"use client";

import {
  useState,
  useMemo,
  useSyncExternalStore,
} from "react";

import { CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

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

import PreprocessingResultsBreadcrumbs from "@/components/breadcrumbs/data-management/data-preparation/PreprocessingResultsBreadcrumbs";

// ================= TYPES =================

type FeatureSelection = {
  target: string;
  method: string;
  selectedFeatures: string[];
  excludedColumns: string[];
  selectedCount: number;
};

type ComparisonRow = {
  metric: string;
  before: string;
  after: string;
  operation: string;
  beforeColor?: string;
  afterColor?: string;
};

// ================= SESSION STORAGE =================

function subscribeToSelection(callback: () => void) {
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("storage", callback);
  };
}

function getSelectionSnapshot(): string | null {
  try {
    return sessionStorage.getItem("aayuFeatureSelection");
  } catch {
    return null;
  }
}

function getServerSnapshot(): string | null {
  return null;
}

// ================= SAMPLE PREPROCESSING RESULTS =================

const sampleResults = {
  originalRecords: 2000,
  retainedRecords: 1994,
  resolvedMissing: 48,
  selectedFeatures: 9,
  encodedFeatures: 14,
  qualityBefore: "94.2%",
  qualityAfter: "99.6%",
};

// ================= BEFORE AND AFTER COMPARISON =================

const comparisonRows: ComparisonRow[] = [
  {
    metric: "Total Records",
    before: "2,000",
    after: "1,994",
    operation: "4 duplicates & 2 invalid rows removed",
  },
  {
    metric: "Missing Cells",
    before: "48 (0.15%)",
    after: "0 (0.00%)",
    operation: "Training-fold median / mode imputation",
    beforeColor: "text-on-warning-soft",
    afterColor: "text-on-success-soft",
  },
  {
    metric: "Class Distribution",
    before: "62.0% Neg / 38.0% Pos",
    after: "62.1% Neg / 37.9% Pos",
    operation: "Stratified preservation + class weights",
  },
  {
    metric: "Feature Representation",
    before: "Raw text & unscaled",
    after: "14 standardized columns",
    operation: "One-Hot encoding + Z-score scaling",
  },
];

// ================= MAIN PAGE =================

export default function Page() {

  const router = useRouter();

  // ================= STATE MANAGEMENT =================

  const [notice, setNotice] = useState("");

  const [isSaved, setIsSaved] = useState(false);

  // ================= LOAD SELECTED FEATURES =================

  const savedSelection = useSyncExternalStore(
    subscribeToSelection,
    getSelectionSnapshot,
    getServerSnapshot
  );

  const featureSelection = useMemo<FeatureSelection | null>(() => {
    if (!savedSelection) {
      return null;
    }

    try {
      const parsed = JSON.parse(savedSelection);

      if (
        !parsed ||
        !Array.isArray(parsed.selectedFeatures)
      ) {
        return null;
      }

      return parsed as FeatureSelection;

    } catch {
      return null;
    }
  }, [savedSelection]);

  // ================= SELECTED FEATURE COUNT =================

  const selectedCount = featureSelection
    ? featureSelection.selectedFeatures.length
    : sampleResults.selectedFeatures;

  // ================= SAMPLE RESULT VALIDATION =================

  const sampleSelectionIds = [
    "irregular_heartbeat",
    "age",
    "fatigue",
    "dizziness",
    "sweating",
    "exercise",
    "diet",
    "headaches",
    "weight_gain",
  ];

  const matchesSampleSelection =
    !featureSelection ||
    (
      selectedCount === sampleSelectionIds.length &&
      sampleSelectionIds.every((id) =>
        featureSelection.selectedFeatures.includes(id)
      )
    );

  // ================= SUMMARY METRIC CARDS =================

  const summaryMetrics = [
    {
      label: "Original Records",
      value: sampleResults.originalRecords.toLocaleString(),
      color: "text-ink",
    },
    {
      label: "Retained Records",
      value: sampleResults.retainedRecords.toLocaleString(),
      color: "text-success",
    },
    {
      label: "Resolved Missing",
      value: sampleResults.resolvedMissing.toLocaleString(),
      color: "text-primary",
    },
    {
      label: "Selected Features",
      value: selectedCount.toLocaleString(),
      color: "text-ink",
    },
    {
      label: "Encoded Features",
      value: matchesSampleSelection
        ? sampleResults.encodedFeatures.toLocaleString()
        : "—",
      color: "text-module-graph",
    },
  ];

  // ================= SAVE CONFIGURATION =================

  const handleSaveConfiguration = () => {
    try {

      const savedPreprocessing = sessionStorage.getItem(
        "aayuPreprocessingConfig"
      );

      const preprocessingConfiguration =
        savedPreprocessing
          ? JSON.parse(savedPreprocessing)
          : null;

      const configuration = {
        dataset: "IHD Lifestyle and Symptom Dataset",
        version: "v1.2",

        preprocessing: preprocessingConfiguration,

        featureSelection,

        selectedCount,

        sampleResults: {
          ...sampleResults,
          selectedFeatures: selectedCount,
          encodedFeatures: matchesSampleSelection
            ? sampleResults.encodedFeatures
            : null,
        },

        isSampleResult: true,

        savedAt: new Date().toISOString(),
      };

      sessionStorage.setItem(
        "aayuPreprocessingResults",
        JSON.stringify(configuration)
      );

      setIsSaved(true);

      setNotice(
        "Preprocessing configuration saved successfully for this session."
      );

    } catch {

      setNotice(
        "Unable to save the configuration. Please try again."
      );

    }
  };

  // ================= CONTINUE TO DATASET PARTITIONING =================

    const handleContinue = () => {
        router.push(
            "/data-management/data-preparation/partitioning"
        );
    };

  // ================= PAGE UI =================

  return (
    <div className="min-h-screen space-y-6 bg-main-bg p-6">

      {/* ================= PAGE HEADING ================= */}

      <div className="space-y-3">

        {/* Breadcrumbs */}

        <PreprocessingResultsBreadcrumbs />

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>

            <h1 className="text-2xl font-semibold text-ink">
              Preprocessing Results
            </h1>

            <p className="mt-1 text-sm text-ink-muted">
              Before-and-after summary for IHD Lifestyle
              and Symptom Dataset (v1.2).
            </p>

          </div>

          {/* ================= ACTION BUTTONS ================= */}

          <div className="flex flex-wrap items-center gap-3">

            {/* Save Configuration */}

            <Button
              type="button"
              variant="outline"
              onClick={handleSaveConfiguration}
            >

              {isSaved && (
                <CheckCircle2 data-icon="inline-start" />
              )}

              {isSaved
                ? "Configuration Saved"
                : "Save Configuration"}

            </Button>

            {/* Continue to Dataset Partitioning */}

            <Button
              type="button"
              onClick={handleContinue}
            >
              Continue to Dataset Partitioning
            </Button>

          </div>

        </div>

      </div>

      {/* ================= ACTION NOTICE ================= */}

      {notice && (

        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border-subtle bg-surface p-4 text-sm text-ink-secondary"
        >

          <span className="flex-1">
            {notice}
          </span>

          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => setNotice("")}
          >
            Dismiss
          </Button>

        </div>

      )}

      {/* ================= SUMMARY METRIC CARDS ================= */}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">

        {summaryMetrics.map((metric) => (

          <Card
            key={metric.label}
            className="min-w-0 gap-2 p-4"
          >

            <p className="text-xs font-medium text-ink-muted">

              {metric.label}

            </p>

            <p
              className={`text-3xl font-semibold tabular-nums ${metric.color}`}
            >

              {metric.value}

            </p>

          </Card>

        ))}

      </div>

      {/* ================= BEFORE AND AFTER COMPARISON ================= */}

      <Card className="min-w-0 gap-0 p-0">

        <CardHeader className="border-b border-border-subtle p-5">

          <div className="flex flex-wrap items-center justify-between gap-3">

            <CardTitle>

              Before-and-After Comparison

            </CardTitle>

            {/* Quality Improvement Badge */}

            <Badge variant="success">

              Quality: {sampleResults.qualityBefore}
              {" → "}
              {sampleResults.qualityAfter}

            </Badge>

          </div>

        </CardHeader>

        <CardContent className="p-0">

          <Table>

            {/* ================= TABLE HEADER ================= */}

            <TableHeader>

              <TableRow className="bg-surface-secondary">

                <TableHead className="px-4">
                  Metric
                </TableHead>

                <TableHead className="px-4">
                  Before Preprocessing
                </TableHead>

                <TableHead className="px-4">
                  After Preprocessing
                </TableHead>

                <TableHead className="px-4">
                  Operation Applied
                </TableHead>

              </TableRow>

            </TableHeader>

            {/* ================= TABLE BODY ================= */}

            <TableBody>

              {comparisonRows.map((row) => (

                <TableRow key={row.metric}>

                  {/* Metric Name */}

                  <TableCell className="px-4 py-3 text-sm font-medium text-ink">

                    {row.metric}

                  </TableCell>

                  {/* Before Preprocessing */}

                  <TableCell
                    className={`px-4 py-3 text-xs ${row.beforeColor ?? "text-ink-secondary"}`}
                  >

                    {row.before}

                  </TableCell>

                  {/* After Preprocessing */}

                  <TableCell
                    className={`px-4 py-3 text-xs ${row.afterColor ?? "text-ink-secondary"}`}
                  >

                    {row.metric === "Feature Representation" &&
                    !matchesSampleSelection
                      ? "Pending recalculation"
                      : row.after}

                  </TableCell>

                  {/* Operation Applied */}

                  <TableCell className="whitespace-normal px-4 py-3 text-xs text-ink-muted">

                    {row.operation}

                  </TableCell>

                </TableRow>

              ))}

            </TableBody>

          </Table>

        </CardContent>

      </Card>

    </div>
  );
}
