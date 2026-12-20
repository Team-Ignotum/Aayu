
"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";

import {
  Bot,
  Search,
  CheckCircle2,
} from "lucide-react";

// ================= SHARED UI COMPONENTS =================

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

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

import FeatureSelectionBreadcrumbs from "@/components/breadcrumbs/data-management/data-preparation/FeatureSelectionBreadcrumbs";

// ================= FEATURE TYPES =================

type Feature = {
  id: string;
  name: string;
  score: number;
};

// ================= FEATURE RANKING SAMPLE DATA =================

const features: Feature[] = [
  {
    id: "irregular_heartbeat",
    name: "Irregular Heartbeat",
    score: 0.24,
  },
  {
    id: "age",
    name: "Age",
    score: 0.19,
  },
  {
    id: "fatigue",
    name: "Fatigue",
    score: 0.14,
  },
  {
    id: "dizziness",
    name: "Dizziness",
    score: 0.11,
  },
  {
    id: "sweating",
    name: "Sweating",
    score: 0.09,
  },
  {
    id: "exercise",
    name: "Exercise",
    score: 0.08,
  },
  {
    id: "diet",
    name: "Diet",
    score: 0.06,
  },
  {
    id: "headaches",
    name: "Headaches",
    score: 0.05,
  },
  {
    id: "weight_gain",
    name: "Weight Gain",
    score: 0.04,
  },
];

// ================= MAIN PAGE =================

export default function Page() {

  const router = useRouter();

  // ================= STATE MANAGEMENT =================

  const [selectedFeatures, setSelectedFeatures] =
    useState<string[]>(
      features.map((feature) => feature.id)
    );

  const [search, setSearch] = useState("");

  const [notice, setNotice] = useState("");

  const [isApplied, setIsApplied] = useState(false);

  // ================= FEATURE SEARCH =================

  const filteredFeatures = useMemo(() => {
    return features.filter((feature) =>
      feature.name
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    );
  }, [search]);

  // ================= SELECTED FEATURE COUNT =================

  const selectedCount = selectedFeatures.length;

  // ================= FEATURE IMPORTANCE CHART =================

  const importantFeatures = useMemo(() => {
    return features
      .filter((feature) =>
        selectedFeatures.includes(feature.id)
      )
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }, [selectedFeatures]);

  // ================= FEATURE SELECTION HANDLER =================

  const handleFeatureToggle = (featureId: string) => {

    setSelectedFeatures((previous) =>
      previous.includes(featureId)
        ? previous.filter((id) => id !== featureId)
        : [...previous, featureId]
    );

    setIsApplied(false);
    setNotice("");
  };

  // ================= APPLY FEATURE SELECTION =================

  const handleApplyFeatures = () => {

    if (selectedFeatures.length === 0) {
      setNotice(
        "Please select at least one predictor before continuing."
      );

      return;
    }

    const configuration = {
      target: "ihd_status",

      method: "mutual-information-random-forest",

      selectedFeatures: selectedFeatures,

      excludedColumns: [
        "patient_ref",
        "ihd_status",
      ],

      selectedCount: selectedFeatures.length,
    };

    try {

      // Save selected predictors temporarily

      sessionStorage.setItem(
        "aayuFeatureSelection",
        JSON.stringify(configuration)
      );

      setIsApplied(true);

      // Navigate to Preprocessing Results screen
      // Requires data-preparation/results/page.tsx

      router.push(
        "/data-management/data-preparation/results"
      );

    } catch {

      setNotice(
        "Unable to save the selected features. Please try again."
      );

    }
  };

  // ================= PAGE UI =================

  return (
    <div className="min-h-screen space-y-6 bg-main-bg p-6">

      {/* ================= PAGE HEADING ================= */}

      <div className="space-y-3">

        {/* Breadcrumbs */}

        <FeatureSelectionBreadcrumbs />

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>

            <h1 className="text-2xl font-semibold text-ink">
              Feature Selection
            </h1>

            <p className="mt-1 text-sm text-ink-muted">

              Select relevant lifestyle and symptom
              predictors for{" "}

              <span className="font-mono text-primary">
                ihd_status
              </span>

              {" "}({selectedCount} of 14 candidate
              predictors retained).

            </p>

          </div>

          {/* Apply & View Results Button */}

          <Button
            type="button"
            onClick={handleApplyFeatures}
            disabled={selectedCount === 0}
          >

            {isApplied && (
              <CheckCircle2 data-icon="inline-start" />
            )}

            Apply &amp; View Results

          </Button>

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

      {/* ================= FEATURE SELECTION METHOD ================= */}

      <Card className="gap-3 p-4">

        <div className="flex flex-wrap items-center justify-between gap-3">

          {/* Selection Method */}

          <div className="flex flex-wrap items-center gap-2">

            <span className="text-xs font-medium text-ink">
              Method:
            </span>

            <Badge variant="outline">

              Automatic (Mutual Information + RF Importance)

            </Badge>

          </div>

          {/* Automatically Excluded Columns */}

          <div className="rounded-md border border-border-subtle bg-surface-secondary px-3 py-2 text-xs text-ink-muted">

            Excluded automatically:{" "}

            <span className="font-mono text-ink">
              patient_ref
            </span>

            {" "}(ID),{" "}

            <span className="font-mono text-ink">
              ihd_status
            </span>

            {" "}(Target)

          </div>

          {/* Selected Predictor Count */}

          <span className="text-xs font-medium text-primary">

            {selectedCount} predictors selected

          </span>

        </div>

      </Card>

      {/* ================= MAIN CONTENT GRID ================= */}

      <div className="grid items-start gap-5 xl:grid-cols-5">

        {/* ================= FEATURE RELEVANCE TABLE ================= */}

        <Card className="min-w-0 gap-0 p-0 xl:col-span-3">

          <CardHeader className="border-b border-border-subtle p-4">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <CardTitle>

                Illustrative Feature Relevance Ranking

              </CardTitle>

              {/* Feature Search */}

              <div className="relative w-full sm:w-44">

                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
                />

                <Input
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Filter features..."
                  aria-label="Filter features"
                  className="h-8 pl-8 text-xs"
                />

              </div>

            </div>

          </CardHeader>

          <CardContent className="p-0">

            <Table>

              {/* ================= TABLE HEADER ================= */}

              <TableHeader>

                <TableRow className="bg-surface-secondary">

                  <TableHead className="px-4">
                    Use
                  </TableHead>

                  <TableHead className="px-4">
                    Feature (Illustrative)
                  </TableHead>

                  <TableHead className="px-4">
                    Relevance Score
                  </TableHead>

                  <TableHead className="px-4">
                    Status
                  </TableHead>

                </TableRow>

              </TableHeader>

              {/* ================= TABLE BODY ================= */}

              <TableBody>

                {filteredFeatures.length === 0 ? (

                  <TableRow>

                    <TableCell
                      colSpan={4}
                      className="py-8 text-center text-sm text-ink-muted"
                    >

                      No matching features found.

                    </TableCell>

                  </TableRow>

                ) : (

                  filteredFeatures.map((feature) => {

                    const isSelected =
                      selectedFeatures.includes(feature.id);

                    return (

                      <TableRow key={feature.id}>

                        {/* Feature Checkbox */}

                        <TableCell className="px-4 py-3">

                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() =>
                              handleFeatureToggle(feature.id)
                            }
                            aria-label={`Select ${feature.name}`}
                            className="size-4 cursor-pointer accent-primary"
                          />

                        </TableCell>

                        {/* Feature Name */}

                        <TableCell className="px-4 py-3 text-sm font-medium text-ink">

                          {feature.name}

                        </TableCell>

                        {/* Relevance Score */}

                        <TableCell className="px-4 py-3 text-xs tabular-nums text-ink-secondary">

                          {feature.score.toFixed(2)}

                        </TableCell>

                        {/* Feature Status */}

                        <TableCell className="px-4 py-3">

                          <Badge
                            variant={
                              isSelected
                                ? "success"
                                : "secondary"
                            }
                          >

                            {isSelected
                              ? "Selected"
                              : "Excluded"}

                          </Badge>

                        </TableCell>

                      </TableRow>

                    );

                  })

                )}

              </TableBody>

            </Table>

          </CardContent>

        </Card>

        {/* ================= RIGHT SIDE PANEL ================= */}

        <div className="min-w-0 space-y-5 xl:col-span-2">

          {/* ================= FEATURE IMPORTANCE CHART ================= */}

          <Card>

            <CardHeader>

              <CardTitle>

                Feature Importance (Training Fold)

              </CardTitle>

            </CardHeader>

            <CardContent className="space-y-4">

              {importantFeatures.length === 0 ? (

                <p className="py-4 text-center text-sm text-ink-muted">

                  Select features to display their importance.

                </p>

              ) : (

                importantFeatures.map((feature) => (

                  <div
                    key={feature.id}
                    className="space-y-2"
                  >

                    {/* Feature Label and Score */}

                    <div className="flex items-center justify-between gap-3 text-xs">

                      <span className="text-ink-secondary">

                        {feature.name}

                      </span>

                      <span className="tabular-nums text-ink-muted">

                        {feature.score.toFixed(2)}

                      </span>

                    </div>

                    {/* Feature Importance Bar */}

                    <div
                      role="meter"
                      aria-label={`${feature.name} relevance score`}
                      aria-valuemin={0}
                      aria-valuemax={0.24}
                      aria-valuenow={feature.score}
                      className="h-2 overflow-hidden rounded-full bg-surface-secondary"
                    >

                      <div
                        className="h-full rounded-full bg-primary transition-all duration-300"
                        style={{
                          width: `${(feature.score / 0.24) * 100}%`,
                        }}
                      />

                    </div>

                  </div>

                ))

              )}

            </CardContent>

          </Card>

          {/* ================= WHY THESE FEATURES ================= */}

          <Card className="border-success bg-success-soft text-on-success-soft">

            <CardHeader>

              <CardTitle className="flex items-center gap-2 text-on-success-soft">

                <Bot size={18} />

                Why These Features?

              </CardTitle>

            </CardHeader>

            <CardContent>

              {importantFeatures.length > 0 ? (

                <p className="text-sm leading-relaxed">

                  In this illustrative ranking,{" "}

                  <strong>

                    {importantFeatures
                      .slice(0, 3)
                      .map((feature) => feature.name)
                      .join(", ")}

                  </strong>

                  {" "}have the highest relevance scores
                  among the currently selected predictors.

                  Feature selection aims to keep the
                  model compact and interpretable.

                </p>

              ) : (

                <p className="text-sm leading-relaxed">

                  Select relevant predictors to view
                  the feature selection summary.

                </p>

              )}

              <p className="mt-3 text-xs">

                Illustrative summary based on sample
                relevance scores.

              </p>

            </CardContent>

          </Card>

        </div>

      </div>

    </div>
  );
}