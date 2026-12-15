"use client";

import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";

import { PatientGraphGenerationResults } from "./PatientGraphGenerationResults";
import {
  getPatientGraphConfigurationSnapshot,
  getServerGraphConfigurationSnapshot,
  parsePatientGraphConfiguration,
  subscribeToPatientGraphConfiguration,
} from "@/lib/patient-graph-configuration-store";
import {
  demoPatientGraphSummary,
  demoPreparedDataset,
} from "@/lib/patient-graph-demo-data";
import type {
  GraphConstructionMethod,
  PatientGraphConfigurationDraft,
  SimilarityMeasure,
} from "@/types/patient-graph-workflow";

export function PatientGraphGenerationPage() {
  const router = useRouter();
  const serializedConfiguration = useSyncExternalStore(
    subscribeToPatientGraphConfiguration,
    getPatientGraphConfigurationSnapshot,
    getServerGraphConfigurationSnapshot,
  );
  let configurationLoadError = "";
  let draft: PatientGraphConfigurationDraft | null = null;
  try {
    draft = parsePatientGraphConfiguration(serializedConfiguration);
    if (serializedConfiguration && !draft) {
      configurationLoadError =
        "The saved demo configuration is invalid or fails its feature leakage checks.";
    }
  } catch {
    configurationLoadError =
      "The saved demo configuration could not be read. Showing default demo results.";
  }

  const configuration = draft?.configuration;
  const constructionPath = "/predictive-intelligence/patient-graph";
  const similarityLabels: Record<SimilarityMeasure, string> = {
    cosine: "Cosine Similarity (Recommended)",
    euclidean: "Euclidean Distance",
    gower: "Gower Similarity (Mixed Types)",
  };
  const constructionLabels: Record<GraphConstructionMethod, string> = {
    knn: "K-Nearest-Neighbour (KNN)",
    "mutual-knn": "Mutual KNN Graph",
    threshold: "Threshold-Based Graph",
  };

  return (
    <PatientGraphGenerationResults
      configurationName={
        configuration?.name ?? "Patient Similarity Graph · Demo"
      }
      similarityLabel={
        configuration
          ? similarityLabels[configuration.similarityMeasure]
          : similarityLabels.cosine
      }
      constructionLabel={
        configuration
          ? constructionLabels[configuration.constructionMethod]
          : constructionLabels.knn
      }
      edgeWeightingLabel={
        configuration?.edgeWeighting === "unweighted"
          ? "Unweighted (Binary)"
          : "Weighted by Similarity Score"
      }
      neighbourCount={configuration?.neighbours ?? 8}
      preparedDatasetName={draft?.preparedDataset.name ?? demoPreparedDataset.name}
      preparedDatasetVersion={
        draft?.preparedDataset.version ?? demoPreparedDataset.version
      }
      patientCount={
        draft?.preparedDataset.recordCount ?? demoPreparedDataset.recordCount
      }
      graphVersion={demoPatientGraphSummary.version}
      configurationLoadError={configurationLoadError}
      onEditParameters={() => router.push(constructionPath)}
      onPatientGraphsClick={() => router.push(constructionPath)}
    />
  );
}
