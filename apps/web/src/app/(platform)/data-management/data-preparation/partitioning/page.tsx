
"use client";

import { useState } from "react";

import { Info } from "lucide-react";

// ================= SHARED UI COMPONENTS =================

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

// ================= BREADCRUMB COMPONENT =================

import DatasetPartitionBreadcrumbs from "@/components/breadcrumbs/data-management/data-preparation/DatasetPartitionBreadcrumbs";

// ================= SAMPLE DATASET INFORMATION =================

const TOTAL_RECORDS = 1994;

// ================= MAIN PAGE =================

export default function Page() {

  // ================= STATE MANAGEMENT =================

  const [trainPercentage, setTrainPercentage] =
    useState(70);

  const [validationPercentage, setValidationPercentage] =
    useState(15);

  const [stratifiedSplitting, setStratifiedSplitting] =
    useState("enabled");

  const [crossValidationFolds, setCrossValidationFolds] =
    useState("5");

  const [randomSeed, setRandomSeed] =
    useState("42");

  const [notice, setNotice] = useState("");

  // ================= TEST PERCENTAGE =================

  const testPercentage =
    100 - trainPercentage - validationPercentage;

  // ================= RECORD COUNT CALCULATION =================

  const trainRecords = Math.round(
    (TOTAL_RECORDS * trainPercentage) / 100
  );

  const validationRecords = Math.round(
    (TOTAL_RECORDS * validationPercentage) / 100
  );

  const testRecords =
    TOTAL_RECORDS - trainRecords - validationRecords;

  // ================= TOTAL PERCENTAGE =================

  const totalPercentage =
    trainPercentage +
    validationPercentage +
    testPercentage;

  // ================= TRAINING PERCENTAGE HANDLER =================

  const handleTrainChange = (value: number) => {

    setTrainPercentage(value);

    setValidationPercentage((previous) =>
      Math.min(previous, 100 - value - 5)
    );

    setNotice("");
  };

  // ================= VALIDATION PERCENTAGE HANDLER =================

  const handleValidationChange = (value: number) => {

    setValidationPercentage(value);

    setNotice("");
  };

  // ================= CONTINUE TO MODEL SELECTION =================

  const handleContinue = () => {

    const seed = Number(randomSeed);

    if (
      randomSeed.trim() === "" ||
      !Number.isSafeInteger(seed) ||
      seed < 0 ||
      seed > 4294967295
    ) {
      setNotice(
        "Please enter a valid non-negative integer random seed."
      );

      return;
    }

    const configuration = {

      totalRecords: TOTAL_RECORDS,

      training: {
        percentage: trainPercentage,
        records: trainRecords,
      },

      validation: {
        percentage: validationPercentage,
        records: validationRecords,
      },

      testing: {
        percentage: testPercentage,
        records: testRecords,
      },

      stratifiedSplitting:
        stratifiedSplitting === "enabled",

      crossValidationFolds:
        Number(crossValidationFolds),

      randomSeed: seed,

      patientLevelSeparation: true,

      isSampleConfiguration: true,
    };

    try {

      sessionStorage.setItem(
        "aayuDatasetPartition",
        JSON.stringify(configuration)
      );

      setNotice(
        "Partition configuration saved for this session. Model Selection screen is not yet connected."
      );

    } catch {

      setNotice(
        "Unable to save the partition configuration. Please try again."
      );

    }
  };

  // ================= PARTITION INFORMATION =================

  const partitions = [
    {
      name: "Training Set",
      shortName: "Train",
      percentage: trainPercentage,
      records: trainRecords,
      color: "bg-primary",
      textColor: "text-on-primary",
      description:
        "Used to fit model weights and preprocessing scalers.",
    },
    {
      name: "Validation Set",
      shortName: "Val",
      percentage: validationPercentage,
      records: validationRecords,
      color: "bg-module-graph",
      textColor: "text-white",
      description:
        "Used to tune hyperparameters and compare candidate models.",
    },
    {
      name: "Held-Out Test Set",
      shortName: "Test",
      percentage: testPercentage,
      records: testRecords,
      color: "bg-ink",
      textColor: "text-main-bg",
      description:
        "Locked until final evaluation. Never used for model selection.",
    },
  ];

  // ================= PAGE UI =================

  return (
    <div className="min-h-screen space-y-6 bg-main-bg p-6">

      {/* ================= PAGE HEADING ================= */}

      <div className="space-y-3">

        {/* Breadcrumbs */}

        <DatasetPartitionBreadcrumbs />

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>

            <h1 className="text-2xl font-semibold text-ink">
              Dataset Partition Configuration
            </h1>

            <p className="mt-1 text-sm text-ink-muted">

              Split {TOTAL_RECORDS.toLocaleString()} retained
              records into strictly separated Training,
              Validation, and Held-Out Testing sets.

            </p>

          </div>

          {/* Continue Button */}

          <Button
            type="button"
            onClick={handleContinue}
          >
            Continue to Model Selection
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

      {/* ================= INTERACTIVE SPLIT ALLOCATION ================= */}

      <Card>

        <CardHeader>

          <div className="flex flex-wrap items-center justify-between gap-3">

            <CardTitle>

              Interactive Split Allocation
              (Total: {totalPercentage}%)

            </CardTitle>

            <Badge variant="success">
              Patient-Level Separation Configured
            </Badge>

          </div>

        </CardHeader>

        <CardContent className="space-y-5">

          {/* ================= PARTITION DISTRIBUTION BAR ================= */}

          <div
            className="flex h-9 w-full overflow-hidden rounded-lg"
            aria-label={`Training ${trainPercentage}%, validation ${validationPercentage}%, testing ${testPercentage}%`}
          >

            {partitions.map((partition) => (

              <div
                key={partition.name}
                className={`flex min-w-0 items-center justify-center overflow-hidden text-xs font-medium transition-all duration-300 ${partition.color} ${partition.textColor}`}
                style={{
                  width: `${partition.percentage}%`,
                }}
                title={`${partition.name}: ${partition.percentage}% (${partition.records.toLocaleString()} records)`}
              >

                <span className="truncate px-1">

                  {partition.shortName}{" "}
                  {partition.percentage}%

                  <span className="hidden md:inline">
                    {" "}({partition.records.toLocaleString()})
                  </span>

                </span>

              </div>

            ))}

          </div>

          {/* ================= PARTITION SLIDERS ================= */}

          <div className="grid gap-5 md:grid-cols-2">

            {/* Training Percentage */}

            <div className="space-y-2">

              <div className="flex items-center justify-between gap-3">

                <Label htmlFor="training-percentage">
                  Training Allocation
                </Label>

                <span className="text-xs font-medium text-primary">
                  {trainPercentage}%
                </span>

              </div>

              <input
                id="training-percentage"
                type="range"
                min={50}
                max={90}
                step={5}
                value={trainPercentage}
                onChange={(event) =>
                  handleTrainChange(
                    Number(event.target.value)
                  )
                }
                className="w-full cursor-pointer accent-primary"
              />

            </div>

            {/* Validation Percentage */}

            <div className="space-y-2">

              <div className="flex items-center justify-between gap-3">

                <Label htmlFor="validation-percentage">
                  Validation Allocation
                </Label>

                <span className="text-xs font-medium text-module-graph">
                  {validationPercentage}%
                </span>

              </div>

              <input
                id="validation-percentage"
                type="range"
                min={5}
                max={100 - trainPercentage - 5}
                step={5}
                value={validationPercentage}
                onChange={(event) =>
                  handleValidationChange(
                    Number(event.target.value)
                  )
                }
                className="w-full cursor-pointer accent-primary"
              />

            </div>

          </div>

          {/* ================= PARTITION SUMMARY CARDS ================= */}

          <div className="grid gap-4 md:grid-cols-3">

            {partitions.map((partition) => (

              <Card
                key={partition.name}
                size="sm"
                className="gap-2 bg-surface-secondary"
              >

                <p className="text-sm font-medium text-ink">

                  {partition.name}
                  {" "}({partition.percentage}%)

                </p>

                <p className="text-xs font-medium tabular-nums text-ink-secondary">

                  {partition.records.toLocaleString()} records

                </p>

                <p className="text-xs leading-relaxed text-ink-muted">

                  {partition.description}

                </p>

              </Card>

            ))}

          </div>

        </CardContent>

      </Card>

      {/* ================= PARTITION CONFIGURATION ================= */}

      <Card>

        <CardContent className="grid gap-5 md:grid-cols-2">

          {/* ================= STRATIFIED SPLITTING ================= */}

          <div className="space-y-2">

            <Label htmlFor="stratified-splitting">

              Stratified Splitting

            </Label>

            <Select
              value={stratifiedSplitting}
              onValueChange={setStratifiedSplitting}
            >

              <SelectTrigger id="stratified-splitting">

                <SelectValue />

              </SelectTrigger>

              <SelectContent>

                <SelectItem value="enabled">

                  Enabled (Preserve 62% / 38% IHD ratio)

                </SelectItem>

                <SelectItem value="disabled">

                  Disabled

                </SelectItem>

              </SelectContent>

            </Select>

          </div>

          {/* ================= CROSS VALIDATION FOLDS ================= */}

          <div className="space-y-2">

            <Label htmlFor="cross-validation-folds">

              Cross-Validation Folds (Training Set)

            </Label>

            <Select
              value={crossValidationFolds}
              onValueChange={setCrossValidationFolds}
            >

              <SelectTrigger id="cross-validation-folds">

                <SelectValue />

              </SelectTrigger>

              <SelectContent>

                <SelectItem value="3">

                  {stratifiedSplitting === "enabled"
                    ? "3-Fold Stratified CV"
                    : "3-Fold CV"}

                </SelectItem>

                <SelectItem value="5">

                  {stratifiedSplitting === "enabled"
                    ? "5-Fold Stratified CV (Recommended)"
                    : "5-Fold CV"}

                </SelectItem>

                <SelectItem value="10">

                  {stratifiedSplitting === "enabled"
                    ? "10-Fold Stratified CV"
                    : "10-Fold CV"}

                </SelectItem>

              </SelectContent>

            </Select>

          </div>

          {/* ================= RANDOM SEED ================= */}

          <div className="space-y-2">

            <Label htmlFor="random-seed">

              Random Seed

            </Label>

            <Input
              id="random-seed"
              type="number"
              min={0}
              max={4294967295}
              step={1}
              value={randomSeed}
              onChange={(event) =>
                setRandomSeed(event.target.value)
              }
              placeholder="Enter random seed"
            />

          </div>

          {/* ================= DATA LEAKAGE PREVENTION ================= */}

          <div className="flex items-start gap-3 rounded-lg border border-info bg-info-soft p-3 text-on-info-soft">

            <Info
              size={18}
              className="shrink-0"
            />

            <p className="text-xs leading-relaxed">

              Patient identifiers must not appear in
              more than one partition, preventing data
              leakage across splits. This separation
              will be enforced during backend partitioning.

            </p>

          </div>

        </CardContent>

      </Card>

      {/* ================= SAMPLE DATA NOTICE ================= */}

      <p className="text-xs leading-relaxed text-ink-muted">

        Demonstration partition configuration using
        1,994 retained synthetic records. Record counts
        are estimated from the selected percentages.
        Actual dataset splitting, stratification,
        patient-level separation and cross-validation
        require backend integration.

      </p>

    </div>
  );
}
