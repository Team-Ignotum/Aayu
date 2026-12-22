import type { PatientGraphConfigurationDraft } from "@/types/patient-graph-workflow";

export const PATIENT_GRAPH_CONFIGURATION_KEY = "aayu.patient-graph.demo-config";
export const PATIENT_GRAPH_CONFIGURATION_UPDATED =
  "aayu-patient-graph-configuration-updated";

export function getPatientGraphConfigurationSnapshot() {
  try {
    return sessionStorage.getItem(PATIENT_GRAPH_CONFIGURATION_KEY);
  } catch {
    return null;
  }
}

export function getServerGraphConfigurationSnapshot() {
  return null;
}

export function subscribeToPatientGraphConfiguration(
  callback: () => void,
) {
  window.addEventListener("storage", callback);
  window.addEventListener(PATIENT_GRAPH_CONFIGURATION_UPDATED, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PATIENT_GRAPH_CONFIGURATION_UPDATED, callback);
  };
}

export function parsePatientGraphConfiguration(
  serialized: string | null,
): PatientGraphConfigurationDraft | null {
  if (!serialized) return null;

  const parsed: unknown = JSON.parse(serialized);
  if (!parsed || typeof parsed !== "object") return null;
  const draft = parsed as Record<string, unknown>;
  const config = draft.configuration;
  const dataset = draft.preparedDataset;

  if (!config || typeof config !== "object" || !dataset || typeof dataset !== "object") {
    return null;
  }

  const graphConfig = config as Record<string, unknown>;
  const preparedDataset = dataset as Record<string, unknown>;
  const splits = graphConfig.splits;
  const splitValues =
    splits && typeof splits === "object"
      ? (splits as Record<string, unknown>)
      : null;

  if (
    typeof graphConfig.name !== "string" ||
    typeof graphConfig.preparedDatasetId !== "string" ||
    !["cosine", "euclidean", "gower"].includes(
      String(graphConfig.similarityMeasure),
    ) ||
    !["knn", "mutual-knn", "threshold"].includes(
      String(graphConfig.constructionMethod),
    ) ||
    typeof graphConfig.neighbours !== "number" ||
    graphConfig.neighbours < 0 ||
    !["weighted", "unweighted"].includes(String(graphConfig.edgeWeighting)) ||
    !["directed", "undirected"].includes(String(graphConfig.directedness)) ||
    !["union", "mutual"].includes(String(graphConfig.symmetrization)) ||
    typeof graphConfig.selfLoops !== "boolean" ||
    !["transductive", "inductive"].includes(
      String(graphConfig.learningStrategy),
    ) ||
    !Number.isInteger(graphConfig.randomSeed) ||
    Number(graphConfig.randomSeed) < 0 ||
    Number(graphConfig.randomSeed) > 4294967295 ||
    !splitValues ||
    !["train", "validation", "test"].every(
      (key) =>
        typeof splitValues[key] === "number" &&
        Number.isFinite(splitValues[key]),
    ) ||
    (graphConfig.minimumSimilarity !== undefined &&
      (typeof graphConfig.minimumSimilarity !== "number" ||
        !Number.isFinite(graphConfig.minimumSimilarity))) ||
    typeof preparedDataset.id !== "string" ||
    typeof preparedDataset.name !== "string" ||
    typeof preparedDataset.version !== "string" ||
    typeof preparedDataset.recordCount !== "number" ||
    !Number.isFinite(preparedDataset.recordCount) ||
    preparedDataset.recordCount < 1 ||
    typeof preparedDataset.targetColumn !== "string" ||
    !Array.isArray(preparedDataset.identifierColumns) ||
    !preparedDataset.identifierColumns.every(
      (column) => typeof column === "string",
    ) ||
    !Array.isArray(preparedDataset.predictorFeatures) ||
    !preparedDataset.predictorFeatures.every(isPreparedFeature) ||
    !Array.isArray(draft.selectedFeatures) ||
    !draft.selectedFeatures.every((feature) => typeof feature === "string") ||
    draft.isDemonstration !== true
  ) {
    return null;
  }

  const identifierColumns = preparedDataset.identifierColumns as string[];
  const predictorFeatures = preparedDataset.predictorFeatures as {
    name: string;
  }[];
  const selectedFeatures = draft.selectedFeatures as string[];
  const availableFeatures = new Set(
    predictorFeatures.map((feature) => feature.name),
  );
  if (
    selectedFeatures.length === 0 ||
    new Set(selectedFeatures).size !== selectedFeatures.length ||
    selectedFeatures.some(
      (feature) =>
        feature === preparedDataset.targetColumn ||
        identifierColumns.includes(feature) ||
        !availableFeatures.has(feature),
    )
  ) {
    return null;
  }

  return parsed as PatientGraphConfigurationDraft;
}

function isPreparedFeature(
  feature: unknown,
): feature is {
  name: string;
  dataType: "numeric" | "binary" | "categorical" | "mixed" | "unknown";
  missingValueCount: number;
} {
  if (!feature || typeof feature !== "object") return false;
  const candidate = feature as Record<string, unknown>;
  return (
    typeof candidate.name === "string" &&
    ["numeric", "binary", "categorical", "mixed", "unknown"].includes(
      String(candidate.dataType),
    ) &&
    typeof candidate.missingValueCount === "number" &&
    Number.isInteger(candidate.missingValueCount) &&
    candidate.missingValueCount >= 0
  );
}
