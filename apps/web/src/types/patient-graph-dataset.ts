export const datasetFeatureTypes = [
  "numeric",
  "binary",
  "categorical",
  "mixed",
  "unknown",
] as const;

export type DatasetFeatureType = (typeof datasetFeatureTypes)[number];

export interface DatasetColumnProfile {
  name: string;
  dataType: DatasetFeatureType;
  missingCount: number;
  missingPercent: number;
  uniqueCount: number;
}

export interface UploadedGraphSchema {
  observations: number;
  columns: DatasetColumnProfile[];
  identifiers: string[];
  targetCandidates: string[];
  selectedTarget: string;
}

export interface UploadedGraphDataset {
  id: number;
  name: string;
  type: string;
  records: string;
  target: string;
  version: string;
  graphSchema: UploadedGraphSchema;
}

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.every((item) => typeof item === "string")
  );
}

function isDatasetColumnProfile(value: unknown): value is DatasetColumnProfile {
  if (!value || typeof value !== "object") return false;

  const profile = value as Record<string, unknown>;

  return (
    typeof profile.name === "string" &&
    typeof profile.dataType === "string" &&
    datasetFeatureTypes.includes(
      profile.dataType as DatasetFeatureType,
    ) &&
    typeof profile.missingCount === "number" &&
    typeof profile.missingPercent === "number" &&
    typeof profile.uniqueCount === "number"
  );
}

export function isUploadedGraphDataset(
  value: unknown,
): value is UploadedGraphDataset {
  if (!value || typeof value !== "object") return false;

  const dataset = value as Record<string, unknown>;
  const graphSchema = dataset.graphSchema;

  if (!graphSchema || typeof graphSchema !== "object") return false;

  const schema = graphSchema as Record<string, unknown>;

  return (
    typeof dataset.id === "number" &&
    typeof dataset.name === "string" &&
    typeof dataset.type === "string" &&
    typeof dataset.records === "string" &&
    typeof dataset.target === "string" &&
    typeof dataset.version === "string" &&
    typeof schema.observations === "number" &&
    Array.isArray(schema.columns) &&
    schema.columns.every(isDatasetColumnProfile) &&
    isStringArray(schema.identifiers) &&
    isStringArray(schema.targetCandidates) &&
    typeof schema.selectedTarget === "string"
  );
}

export function parseUploadedGraphDatasets(
  serializedDatasets: string | null,
): UploadedGraphDataset[] {
  if (!serializedDatasets) return [];

  const parsed: unknown = JSON.parse(serializedDatasets);

  if (!Array.isArray(parsed)) {
    throw new Error("Uploaded dataset metadata must be a list.");
  }

  return parsed.filter(isUploadedGraphDataset);
}
