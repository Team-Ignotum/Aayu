"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  ShieldAlert,
  CheckCircle2,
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

// ================= PREPROCESSING TYPES =================

type PipelineStep = {
  id: number;
  title: string;
  description: string;
};

type ConfigurationCard = {
  id: string;
  title: string;
  description: string;
};

// ================= PREPROCESSING PIPELINE =================

const pipelineSteps: PipelineStep[] = [
  {
    id: 1,
    title: "Deduplicate",
    description: "Remove 4 exact rows",
  },
  {
    id: 2,
    title: "Impute Missing",
    description: "Median / Mode (Train)",
  },
  {
    id: 3,
    title: "Outliers",
    description: "Clip Age [18–100]",
  },
  {
    id: 4,
    title: "Encode",
    description: "One-Hot / Ordinal",
  },
  {
    id: 5,
    title: "Scale",
    description: "StandardScaler",
  },
  {
    id: 6,
    title: "Imbalance",
    description: "Balanced Class Weights",
  },
];

// ================= CONFIGURATION CARDS =================

const configurationCards: ConfigurationCard[] = [
  {
    id: "missing-values",
    title: "Missing Value Handling",
    description:
      "48 missing cells detected across Exercise, Diet, and Irregular Heartbeat. Imputation uses training-fold statistics.",
  },
  {
    id: "duplicates-outliers",
    title: "Duplicate & Outlier Handling",
    description:
      "Removes 4 exact duplicate rows and clips 2 invalid Age records (>120) using proposed domain bounds.",
  },
  {
    id: "categorical-encoding",
    title: "Categorical Encoding",
    description:
      "Converts lifestyle categories (Diet, Exercise) into numeric indicators while preserving ordered levels where appropriate.",
  },
  {
    id: "scaling-imbalance",
    title: "Numerical Scaling & Class Imbalance",
    description:
      "Standardizes numeric features for SVM, KNN, and GNNs, and applies balanced class weights (62% / 38%).",
  },
];

// ================= RECOMMENDED CONFIGURATION =================

const recommendedConfiguration = {
  deduplicate: true,

  missingValues: {
    numerical: "median",
    categorical: "mode",
    fitOnTrainingOnly: true,
  },

  outliers: {
    method: "clip",
    feature: "Age",
    minimum: 18,
    maximum: 100,
  },

  encoding: {
    nominal: "one-hot",
    ordinal: "ordinal",
  },

  scaling: "standard-scaler",

  classImbalance: "balanced-class-weights",
};

// ================= MAIN PAGE =================

export default function Page() {

  const router = useRouter();

  // ================= STATE MANAGEMENT =================

  const [defaultsApplied, setDefaultsApplied] =
    useState(false);

  const [notice, setNotice] = useState("");

  // ================= APPLY RECOMMENDED DEFAULTS =================

  const handleApplyDefaults = () => {
    try {
      sessionStorage.setItem(
        "aayuPreprocessingConfig",
        JSON.stringify(recommendedConfiguration)
      );

      setDefaultsApplied(true);

      setNotice(
        "Recommended preprocessing configuration saved successfully."
      );
    } catch {
      setNotice(
        "Unable to save the preprocessing configuration."
      );
    }
  };

  
  // ================= CONTINUE TO FEATURE SELECTION =================

  const handleContinue = () => {
    router.push(
      "/data-management/data-preparation/feature-selection"
    );
  };

  // ================= PAGE UI =================

  return (
    <div className="min-h-screen space-y-6 bg-main-bg p-6">

      {/* ================= PAGE HEADING ================= */}

      <div>

        <h1 className="text-2xl font-semibold text-ink">
          Preprocessing Configuration
        </h1>

        <p className="mt-1 text-sm text-ink-muted">
          Configure how missing values, encoding, scaling,
          and class balance are prepared for modelling.
        </p>

      </div>

      {/* ================= ACTION BUTTONS ================= */}

      <div className="flex flex-wrap items-center gap-3">

        {/* Apply Recommended Defaults */}

        <Button
          type="button"
          variant="outline"
          onClick={handleApplyDefaults}
        >

          {defaultsApplied && (
            <CheckCircle2 data-icon="inline-start" />
          )}

          {defaultsApplied
            ? "Recommended Defaults Applied"
            : "Apply Recommended Defaults"}

        </Button>

        {/* Continue to Feature Selection */}

        <Button
          type="button"
          onClick={handleContinue}
        >
          Continue to Feature Selection
        </Button>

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

      {/* ================= DATA LEAKAGE PREVENTION POLICY ================= */}

      <div className="flex items-start gap-3 rounded-lg border border-warning bg-warning-soft p-4 text-on-warning-soft">

        <ShieldAlert
          size={20}
          className="shrink-0"
        />

        <div className="space-y-1">

          <h2 className="text-sm font-semibold">
            Data Leakage Prevention Policy
          </h2>

          <p className="text-xs leading-relaxed">

            All learned transformations (imputation
            medians/modes, scaling parameters, encoders)
            are fitted{" "}

            <strong>
              strictly within training partitions
            </strong>

            {" "}and applied unchanged to validation
            and held-out test sets. Any class resampling
            is performed only within training partitions.

          </p>

        </div>

      </div>

      {/* ================= VISUAL PREPROCESSING PIPELINE ================= */}

      <Card className="min-w-0">

        <CardHeader>

          <CardTitle>
            Visual Preprocessing Pipeline
          </CardTitle>

        </CardHeader>

        <CardContent>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">

            {pipelineSteps.map((step) => (

              <div
                key={step.id}
                className="flex min-h-24 flex-col items-center justify-center gap-2 rounded-lg border border-border-subtle bg-primary-soft p-3 text-center"
              >

                {/* Pipeline Step Title */}

                <p className="text-xs font-medium text-on-primary-soft">

                  {step.id}. {step.title}

                </p>

                {/* Pipeline Step Description */}

                <p className="text-xs leading-relaxed text-ink-secondary">

                  {step.description}

                </p>

              </div>

            ))}

          </div>

        </CardContent>

      </Card>

      {/* ================= PREPROCESSING CONFIGURATION CARDS ================= */}

      <div className="grid gap-4 md:grid-cols-2">

        {configurationCards.map((configuration) => (

          <Card
            key={configuration.id}
            className="min-w-0 gap-3"
          >

            <CardHeader>

              <div className="flex flex-wrap items-center justify-between gap-2">

                {/* Configuration Title */}

                <CardTitle className="text-sm">

                  {configuration.title}

                </CardTitle>

                {/* Recommended Status */}

                <Badge variant="success">

                  {defaultsApplied
                    ? "Configured"
                    : "Recommended"}

                </Badge>

              </div>

            </CardHeader>

            <CardContent>

              {/* Configuration Description */}

              <p className="text-xs leading-relaxed text-ink-secondary">

                {configuration.description}

              </p>

            </CardContent>

          </Card>

        ))}

      </div>
    </div>
  );
}
