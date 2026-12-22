"use client";

import { useState } from "react";
import { ShieldCheck, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PreparedDatasetPanel } from "./PreparedDatasetPanel";
import { GraphLearningSettings } from "./GraphLearningSettings";
import { GraphConfigurationSummary } from "./GraphConfigurationSummary";
import {
  constructionOptions,
  GraphParameterForm,
  similarityOptions,
  weightingOptions,
} from "./GraphParameterForm";
import { PrivacyLeakagePanel } from "./PrivacyLeakagePanel";
import { demoPreparedDataset } from "@/lib/patient-graph-demo-data";
import {
  PATIENT_GRAPH_CONFIGURATION_KEY,
  PATIENT_GRAPH_CONFIGURATION_UPDATED,
} from "@/lib/patient-graph-configuration-store";
import type {
  EdgeWeighting,
  GraphConstructionMethod,
  GraphLearningSettingsDraft,
  PatientGraphConfigurationDraft,
  SimilarityMeasure,
} from "@/types/patient-graph-workflow";
import { GraphNeighbourhoodPreview } from "@/components/patient-graph/GraphNeighbourhoodPreview";

const PREVIEW_CLUSTER_SIZE = 12;

export default function PatientGraphConstructionPage() {
  const router = useRouter();
  const [configurationName, setConfigurationName] = useState(
    "Patient Similarity Graph",
  );
  const [similarityMeasure, setSimilarityMeasure] =
    useState<SimilarityMeasure>("cosine");
  const [constructionMethod, setConstructionMethod] =
    useState<GraphConstructionMethod>("knn");
  const [neighbourInput, setNeighbourInput] = useState("8");
  const [edgeWeighting, setEdgeWeighting] = useState<EdgeWeighting>("weighted");
  const [directedness, setDirectedness] = useState<"directed" | "undirected">(
    "undirected",
  );
  const [symmetrization, setSymmetrization] = useState<"union" | "mutual">(
    "union",
  );
  const [selfLoops, setSelfLoops] = useState(false);
  const [minimumSimilarity, setMinimumSimilarity] = useState("0.72");
  const [learning, setLearning] = useState<GraphLearningSettingsDraft>({
    strategy: "transductive",
    splits: { train: "70", validation: "15", test: "15" },
    randomSeed: "42",
  });
  const [selectedFeatures, setSelectedFeatures] = useState(
    demoPreparedDataset.predictorFeatures.map((feature) => feature.name),
  );
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [storageError, setStorageError] = useState("");

  const neighbourCount = Number(neighbourInput);

  const similarityLabel =
    similarityOptions.find((option) => option.value === similarityMeasure)
      ?.short ?? "Cosine";
  const similarityDisplayLabel =
    similarityOptions.find((option) => option.value === similarityMeasure)
      ?.label ?? similarityOptions[0].label;
  const constructionLabel =
    constructionOptions.find((option) => option.value === constructionMethod)
      ?.label ?? constructionOptions[0].label;
  const edgeWeightingLabel =
    weightingOptions.find((option) => option.value === edgeWeighting)?.label ??
    weightingOptions[0].label;

  const handleGenerate = () => {
    const errors: string[] = [];
    if (!configurationName.trim()) errors.push("Enter a graph configuration name.");
    if (selectedFeatures.length === 0) {
      errors.push("Select at least one predictor feature.");
    }
    const excludedColumns = new Set([
      demoPreparedDataset.targetColumn,
      ...demoPreparedDataset.identifierColumns,
    ]);
    if (selectedFeatures.some((feature) => excludedColumns.has(feature))) {
      errors.push("Target and identifier columns cannot be selected as predictors.");
    }
    const availableFeatures = new Set(
      demoPreparedDataset.predictorFeatures.map((feature) => feature.name),
    );
    if (selectedFeatures.some((feature) => !availableFeatures.has(feature))) {
      errors.push("Selected features must exist in the prepared dataset.");
    }
    if (
      constructionMethod !== "threshold" &&
      (!Number.isInteger(neighbourCount) ||
        neighbourCount < 1 ||
        neighbourCount >= demoPreparedDataset.recordCount)
    ) {
      errors.push("K must be a positive integer smaller than the record count.");
    }

    const splitValues = [
      Number(learning.splits.train),
      Number(learning.splits.validation),
      Number(learning.splits.test),
    ];
    if (
      splitValues.some((value) => !Number.isFinite(value) || value <= 0) ||
      Math.abs(splitValues.reduce((sum, value) => sum + value, 0) - 100) >
        0.000001
    ) {
      errors.push("Train, validation, and test splits must sum to 100%.");
    }

    const seed = Number(learning.randomSeed);
    if (
      learning.randomSeed.trim() === "" ||
      !Number.isInteger(seed) ||
      seed < 0 ||
      seed > 4294967295
    ) {
      errors.push("Random seed must be an integer from 0 to 4,294,967,295.");
    }

    if (constructionMethod === "threshold") {
      const threshold = Number(minimumSimilarity);
      if (
        minimumSimilarity.trim() === "" ||
        !Number.isFinite(threshold) ||
        threshold < 0 ||
        threshold > 1
      ) {
        errors.push("Minimum similarity threshold must be between 0 and 1.");
      }
    }

    setValidationErrors(errors);
    setStorageError("");
    if (errors.length > 0) return;

    const graphConfiguration: PatientGraphConfigurationDraft = {
      configuration: {
        name: configurationName.trim(),
        preparedDatasetId: demoPreparedDataset.id,
        similarityMeasure,
        constructionMethod,
        neighbours:
          constructionMethod === "threshold" ? 0 : neighbourCount,
        edgeWeighting,
        directedness,
        symmetrization,
        selfLoops,
        minimumSimilarity:
          constructionMethod === "threshold"
            ? Number(minimumSimilarity)
            : undefined,
        learningStrategy: learning.strategy,
        splits: {
          train: Number(learning.splits.train),
          validation: Number(learning.splits.validation),
          test: Number(learning.splits.test),
        },
        randomSeed: Number(learning.randomSeed),
      },
      preparedDataset: {
        id: demoPreparedDataset.id,
        name: demoPreparedDataset.name,
        version: demoPreparedDataset.version,
        recordCount: demoPreparedDataset.recordCount,
        targetColumn: demoPreparedDataset.targetColumn,
        identifierColumns: demoPreparedDataset.identifierColumns,
        predictorFeatures: demoPreparedDataset.predictorFeatures,
      },
      selectedFeatures,
      isDemonstration: true,
    };

    try {
      sessionStorage.setItem(
        PATIENT_GRAPH_CONFIGURATION_KEY,
        JSON.stringify(graphConfiguration),
      );
      window.dispatchEvent(new Event(PATIENT_GRAPH_CONFIGURATION_UPDATED));
      router.push("/predictive-intelligence/patient-graph/generate");
    } catch {
      setStorageError(
        "The demo configuration could not be saved in this browser session.",
      );
    }
  };

  return (
    <main className="min-h-[calc(100dvh-3rem)] bg-main-bg p-5 md:p-8">
      <div className="mx-auto max-w-[1440px] space-y-5">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-[28px] leading-[34px] font-semibold tracking-[-0.4px] text-ink">
              Patient Similarity Graph Construction
            </h1>

            <p className="max-w-2xl text-sm leading-5 text-ink-secondary">
              Review synthetic prepared-dataset metadata and configure a
              frontend-only patient graph demonstration.
            </p>
          </div>

          <Button
            type="button"
            onClick={handleGenerate}
            className="h-10 gap-2 bg-module-graph px-4 text-white hover:bg-module-graph/90"
          >
            <Sparkles className="size-4" />
            Continue to Demo Generation
          </Button>
        </header>

        <PrivacyLeakagePanel />
        <PreparedDatasetPanel
          selectedFeatures={selectedFeatures}
          onSelectedFeaturesChange={setSelectedFeatures}
        />

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <GraphParameterForm
            configurationName={configurationName}
            onConfigurationNameChange={setConfigurationName}
            similarityMeasure={similarityMeasure}
            onSimilarityMeasureChange={setSimilarityMeasure}
            constructionMethod={constructionMethod}
            onConstructionMethodChange={setConstructionMethod}
            neighbourInput={neighbourInput}
            onNeighbourInputChange={setNeighbourInput}
            edgeWeighting={edgeWeighting}
            onEdgeWeightingChange={setEdgeWeighting}
            directedness={directedness}
            onDirectednessChange={setDirectedness}
            symmetrization={symmetrization}
            onSymmetrizationChange={setSymmetrization}
            minimumSimilarity={minimumSimilarity}
            onMinimumSimilarityChange={setMinimumSimilarity}
            selfLoops={selfLoops}
            onSelfLoopsChange={setSelfLoops}
          />

          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <CardTitle>Sampled Neighbourhood Preview</CardTitle>

                  <p className="text-sm text-ink-secondary">
                    Illustrative {PREVIEW_CLUSTER_SIZE}-node layout (k ={" "}
                    {neighbourCount || "—"}, {similarityLabel})
                  </p>
                </div>

                <Badge variant="graph">Preview</Badge>
              </div>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col gap-4">
              <div className="flex min-h-[320px] flex-1 items-center justify-center overflow-hidden rounded-lg border border-border-subtle bg-surface-secondary p-4">
                <GraphNeighbourhoodPreview
                  neighbourCount={neighbourCount}
                  similarityLabel={similarityLabel}
                />
              </div>

              <p className="text-xs leading-4 text-ink-muted">
                Preview geometry is not computed from this dataset or
                configuration. No estimate or graph calculation is available.
              </p>
            </CardContent>
          </Card>
        </div>

        <GraphLearningSettings
          value={learning}
          onChange={setLearning}
        />

        <GraphConfigurationSummary
          configurationName={configurationName}
          selectedFeatures={selectedFeatures}
          similarityDisplayLabel={similarityDisplayLabel}
          constructionLabel={constructionLabel}
          constructionMethod={constructionMethod}
          neighbourInput={neighbourInput}
          edgeWeightingLabel={edgeWeightingLabel}
          directedness={directedness}
          symmetrization={symmetrization}
          selfLoops={selfLoops}
          learning={learning}
        />
        {validationErrors.length > 0 && (
          <div
            role="alert"
            className="rounded-lg border border-error/20 bg-error-soft p-4 text-on-error-soft"
          >
            <p className="text-sm font-semibold">
              Fix these settings before continuing:
            </p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-xs">
              {validationErrors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </div>
        )}
        {storageError && (
          <p role="alert" className="text-xs text-error">
            {storageError}
          </p>
        )}

        <footer className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-xs text-ink-muted">
            <ShieldCheck className="size-4 text-success" aria-hidden="true" />
            Demo target labels and identifiers are not selected as predictors;
            backend isolation is not yet verified.
          </p>
          <Button
            type="button"
            onClick={handleGenerate}
            className="bg-module-graph text-white"
          >
            Continue to Demo Generation
          </Button>
        </footer>
      </div>
    </main>
  );
}
