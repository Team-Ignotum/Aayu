import type {
  GnnArchitecture,
  GnnArchitectureParameters,
  GnnConfigurationDemoDraft,
  GnnTrainingConfiguration,
  LearningStrategy,
  CommonGnnParameters,
} from "@/types/patient-graph-workflow";

export const GNN_CONFIGURATION_DEMO_KEY =
  "aayu.patient-graph.demo-gnn-configuration";
export const GNN_CONFIGURATION_DEMO_UPDATED =
  "aayu-patient-graph-gnn-configuration-updated";

export function saveGnnConfigurationDemoDraft(
  draft: GnnConfigurationDemoDraft,
) {
  sessionStorage.setItem(GNN_CONFIGURATION_DEMO_KEY, JSON.stringify(draft));
  window.dispatchEvent(new Event(GNN_CONFIGURATION_DEMO_UPDATED));
}

export function getGnnConfigurationDemoSnapshot() {
  try {
    return sessionStorage.getItem(GNN_CONFIGURATION_DEMO_KEY);
  } catch {
    return null;
  }
}

export function getServerGnnConfigurationDemoSnapshot() {
  return null;
}

export function subscribeToGnnConfigurationDemo(
  callback: () => void,
) {
  window.addEventListener("storage", callback);
  window.addEventListener(GNN_CONFIGURATION_DEMO_UPDATED, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(GNN_CONFIGURATION_DEMO_UPDATED, callback);
  };
}

export function parseGnnConfigurationDemoDraft(
  serialized: string | null,
): GnnConfigurationDemoDraft | null {
  if (!serialized) return null;

  try {
    const parsed: unknown = JSON.parse(serialized);
    if (!isRecord(parsed) || parsed.isDemonstration !== true) return null;
    if (
      typeof parsed.graphName !== "string" ||
      typeof parsed.graphVersion !== "string" ||
      !isGnnTrainingConfiguration(parsed.configuration)
    ) {
      return null;
    }

    return {
      configuration: parsed.configuration,
      graphName: parsed.graphName,
      graphVersion: parsed.graphVersion,
      isDemonstration: true,
    };
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isArchitecture(value: unknown): value is GnnArchitecture {
  return value === "gcn" || value === "gat" || value === "graphsage";
}

function isLearningStrategy(value: unknown): value is LearningStrategy {
  return value === "transductive" || value === "inductive";
}

function isGnnTrainingConfiguration(
  value: unknown,
): value is GnnTrainingConfiguration {
  if (!isRecord(value)) return false;
  return (
    isArchitecture(value.architecture) &&
    isLearningStrategy(value.learningStrategy) &&
    isCommonParameters(value.common) &&
    isArchitectureParameters(value.architectureParameters, value.architecture)
  );
}

function isCommonParameters(value: unknown): value is CommonGnnParameters {
  if (!isRecord(value)) return false;
  return (
    typeof value.learningRate === "number" &&
    Number.isFinite(value.learningRate) &&
    value.learningRate >= 0.000001 &&
    value.learningRate <= 1 &&
    typeof value.dropout === "number" &&
    Number.isFinite(value.dropout) &&
    value.dropout >= 0 &&
    value.dropout <= 0.9 &&
    typeof value.epochs === "number" &&
    Number.isInteger(value.epochs) &&
    value.epochs >= 1 &&
    value.epochs <= 10000 &&
    typeof value.earlyStoppingPatience === "number" &&
    Number.isInteger(value.earlyStoppingPatience) &&
    value.earlyStoppingPatience >= 1 &&
    value.earlyStoppingPatience <= 1000 &&
    ["adam", "adamw", "sgd"].includes(String(value.optimizer)) &&
    typeof value.weightDecay === "number" &&
    Number.isFinite(value.weightDecay) &&
    value.weightDecay >= 0 &&
    value.weightDecay <= 1 &&
    typeof value.batchSize === "number" &&
    Number.isInteger(value.batchSize) &&
    value.batchSize >= 1 &&
    value.batchSize <= 100000 &&
    typeof value.randomSeed === "number" &&
    Number.isInteger(value.randomSeed) &&
    value.randomSeed >= 0 &&
    value.randomSeed <= 4294967295 &&
    ["recall", "f1", "accuracy", "precision"].includes(
      String(value.optimizationMetric),
    )
  );
}

function isArchitectureParameters(
  value: unknown,
  architecture: GnnArchitecture,
): value is GnnArchitectureParameters {
  if (!isRecord(value) || value.architecture !== architecture) return false;
  if (architecture === "gcn") {
    return (
      typeof value.convolutionLayers === "number" &&
      Number.isInteger(value.convolutionLayers) &&
      value.convolutionLayers >= 1 &&
      value.convolutionLayers <= 8 &&
      typeof value.hiddenDimensions === "number" &&
      Number.isInteger(value.hiddenDimensions) &&
      value.hiddenDimensions >= 8 &&
      value.hiddenDimensions <= 512 &&
      ["none", "batch", "layer"].includes(String(value.normalization))
    );
  }
  if (architecture === "gat") {
    return (
      typeof value.attentionHeads === "number" &&
      Number.isInteger(value.attentionHeads) &&
      value.attentionHeads >= 1 &&
      value.attentionHeads <= 32 &&
      typeof value.attentionDropout === "number" &&
      Number.isFinite(value.attentionDropout) &&
      value.attentionDropout >= 0 &&
      value.attentionDropout <= 0.9 &&
      ["concat", "mean"].includes(String(value.headAggregation))
    );
  }
  return (
    ["mean", "pool", "max"].includes(String(value.aggregation)) &&
    typeof value.firstHopSamples === "number" &&
    Number.isInteger(value.firstHopSamples) &&
    value.firstHopSamples >= 1 &&
    value.firstHopSamples <= 1000 &&
    typeof value.secondHopSamples === "number" &&
    Number.isInteger(value.secondHopSamples) &&
    value.secondHopSamples >= 1 &&
    value.secondHopSamples <= 1000
  );
}
