export type FeatureDataType =
  | "numeric"
  | "binary"
  | "categorical"
  | "mixed"
  | "unknown";

export interface PreparedFeature {
  name: string;
  dataType: FeatureDataType;
  missingValueCount: number;
}

export interface PreparedDatasetSummary {
  id: string;
  name: string;
  version: string;
  recordCount: number;
  targetColumn: string;
  identifierColumns: string[];
  missingValueCount: number;
  predictorFeatures: PreparedFeature[];
  preprocessingHistory: string[];
  isDemonstration: true;
}

export type LearningStrategy = "transductive" | "inductive";

export interface DatasetSplitPercentages {
  train: number;
  validation: number;
  test: number;
}

export interface GraphLearningSettingsDraft {
  strategy: LearningStrategy;
  splits: {
    train: string;
    validation: string;
    test: string;
  };
  randomSeed: string;
}

export type SimilarityMeasure = "cosine" | "euclidean" | "gower";
export type GraphConstructionMethod = "knn" | "mutual-knn" | "threshold";
export type EdgeWeighting = "weighted" | "unweighted";

export interface PatientGraphConfiguration {
  name: string;
  preparedDatasetId: string;
  similarityMeasure: SimilarityMeasure;
  constructionMethod: GraphConstructionMethod;
  neighbours: number;
  edgeWeighting: EdgeWeighting;
  directedness: "directed" | "undirected";
  symmetrization: "union" | "mutual";
  selfLoops: boolean;
  minimumSimilarity?: number;
  learningStrategy: LearningStrategy;
  splits: DatasetSplitPercentages;
  randomSeed: number;
}

export interface PatientGraphConfigurationDraft {
  configuration: PatientGraphConfiguration;
  preparedDataset: Pick<
    PreparedDatasetSummary,
    | "id"
    | "name"
    | "version"
    | "recordCount"
    | "targetColumn"
    | "identifierColumns"
    | "predictorFeatures"
  >;
  selectedFeatures: string[];
  isDemonstration: true;
}

export type GraphGenerationStatus =
  | "pending"
  | "queued"
  | "running"
  | "completed"
  | "failed"
  | "cancelled";

export interface GraphGenerationLog {
  timestamp: string;
  level: "info" | "warning" | "error";
  message: string;
}

export interface GraphVersionSummary {
  version: string;
  createdAt: string;
  status: "current" | "previous";
  configuration: string;
}

export type GnnArchitecture = "gcn" | "gat" | "graphsage";

export interface CommonGnnParameters {
  learningRate: number;
  dropout: number;
  epochs: number;
  earlyStoppingPatience: number;
  optimizer: "adam" | "adamw" | "sgd";
  weightDecay: number;
  batchSize: number;
  randomSeed: number;
  optimizationMetric: "recall" | "f1" | "accuracy" | "precision";
}

export type GnnArchitectureParameters =
  | {
      architecture: "gcn";
      convolutionLayers: number;
      hiddenDimensions: number;
      normalization: "none" | "batch" | "layer";
    }
  | {
      architecture: "gat";
      attentionHeads: number;
      attentionDropout: number;
      headAggregation: "concat" | "mean";
    }
  | {
      architecture: "graphsage";
      aggregation: "mean" | "pool" | "max";
      firstHopSamples: number;
      secondHopSamples: number;
    };

export interface GnnTrainingConfiguration {
  architecture: GnnArchitecture;
  learningStrategy: LearningStrategy;
  common: CommonGnnParameters;
  architectureParameters: GnnArchitectureParameters;
}

export interface GnnConfigurationDemoDraft {
  configuration: GnnTrainingConfiguration;
  graphName: string;
  graphVersion: string;
  isDemonstration: true;
}

export interface TrainingLogEntry {
  timestamp: string;
  level: "info" | "warning" | "error";
  message: string;
}

export interface CheckpointSummary {
  latestCheckpoint: string;
  bestCheckpoint: string;
  bestEpoch: number;
  bestValidationMetric: number;
  status: "demo-ready" | "not-created";
}
