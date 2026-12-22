import type {
  GraphGenerationLog,
  GraphVersionSummary,
  PreparedDatasetSummary,
  CheckpointSummary,
  TrainingLogEntry,
} from "@/types/patient-graph-workflow";

export const demoPreparedDataset: PreparedDatasetSummary = {
  id: "prepared-demo-cohort",
  name: "Prepared Cardio Lifestyle Cohort",
  version: "demo-v1.2",
  recordCount: 1994,
  targetColumn: "demo_outcome_label",
  identifierColumns: ["demo_patient_ref"],
  missingValueCount: 184,
  predictorFeatures: [
    { name: "age_years", dataType: "numeric", missingValueCount: 0 },
    { name: "body_mass_index", dataType: "numeric", missingValueCount: 62 },
    { name: "resting_heart_rate", dataType: "numeric", missingValueCount: 0 },
    { name: "activity_level", dataType: "categorical", missingValueCount: 41 },
    { name: "reported_fatigue", dataType: "binary", missingValueCount: 12 },
    { name: "sleep_hours", dataType: "numeric", missingValueCount: 69 },
  ],
  preprocessingHistory: [
    "Missing-value strategy recorded (demonstration metadata)",
    "Categorical features encoded (demonstration metadata)",
    "Numerical features scaled (demonstration metadata)",
  ],
  isDemonstration: true,
};

export const demoPatientGraphSummary = {
  name: "Patient Similarity Graph",
  version: "demo-v1.2",
};

export const demoModelRegistrationIdentity = {
  modelName: "Patient Similarity GNN Demo",
  version: "1.0.0",
  experimentId: "EXP-DEMO-004",
};

export const demoTrainingRunSummary = {
  completedEpochs: 60,
  duration: "4m 32s (illustrative)",
};

export const demoGraphGenerationPreview = {
  edgeCount: 15952,
  similarityBuckets: [
    { range: "0.6–0.7", percentage: 12 },
    { range: "0.7–0.8", percentage: 31 },
    { range: "0.8–0.9", percentage: 39 },
    { range: "0.9–1.0", percentage: 18 },
  ],
};

export const demoGraphVersions: GraphVersionSummary[] = [
  {
    version: "demo-v1.2",
    createdAt: "2026-03-16 10:42 UTC",
    status: "current",
    configuration: "Cosine · KNN (k=8) · weighted",
  },
  {
    version: "demo-v1.1",
    createdAt: "2026-03-14 16:18 UTC",
    status: "previous",
    configuration: "Cosine · KNN (k=6) · weighted",
  },
  {
    version: "demo-v1.0",
    createdAt: "2026-03-12 09:05 UTC",
    status: "previous",
    configuration: "Euclidean · KNN (k=8) · binary",
  },
];

export const demoGenerationLogs: GraphGenerationLog[] = [
  {
    timestamp: "2026-03-16 10:42:01 UTC",
    level: "info",
    message: "Demo job created from the selected graph configuration.",
  },
  {
    timestamp: "2026-03-16 10:42:03 UTC",
    level: "info",
    message: "Prepared dataset metadata loaded for the demo workflow.",
  },
  {
    timestamp: "2026-03-16 10:42:08 UTC",
    level: "warning",
    message: "Graph checks and metrics are illustrative; no graph service ran.",
  },
];

export const demoTrainingCheckpoints: CheckpointSummary = {
  latestCheckpoint: "demo-checkpoint-epoch-60",
  bestCheckpoint: "demo-checkpoint-epoch-42",
  bestEpoch: 42,
  bestValidationMetric: 0.879,
  status: "demo-ready",
};

export const demoTrainingLogs: TrainingLogEntry[] = [
  { timestamp: "10:42:01", level: "info", message: "Demo run initialized from the selected GNN configuration." },
  { timestamp: "10:42:12", level: "info", message: "Epoch 1/60 · illustrative training loss 0.78." },
  { timestamp: "10:43:04", level: "info", message: "Validation updated · illustrative recall 0.81." },
  { timestamp: "10:44:10", level: "info", message: "Learning rate event · demo value remains 0.005." },
  { timestamp: "10:44:52", level: "info", message: "Early-stopping monitor checked · stop condition not triggered in this demo." },
  { timestamp: "10:45:36", level: "warning", message: "Best metric updated at epoch 42 (demo state)." },
  { timestamp: "10:46:31", level: "info", message: "Demo checkpoint event · no checkpoint file was written." },
  { timestamp: "10:46:32", level: "error", message: "Example error event: no training or artifact service is connected." },
  { timestamp: "10:46:33", level: "warning", message: "Run marked complete for UI demonstration; no model was trained." },
];

export const demoTrainingChartData = [
  { epoch: "1", trainingLoss: 0.78, validationLoss: 0.74 },
  { epoch: "8", trainingLoss: 0.64, validationLoss: 0.61 },
  { epoch: "16", trainingLoss: 0.51, validationLoss: 0.49 },
  { epoch: "24", trainingLoss: 0.41, validationLoss: 0.4 },
  { epoch: "32", trainingLoss: 0.34, validationLoss: 0.35 },
  { epoch: "42", trainingLoss: 0.28, validationLoss: 0.31 },
  { epoch: "60", trainingLoss: 0.26, validationLoss: 0.3 },
];

export const demoTrainingMetrics = [
  { label: "Training Loss", value: "0.28" },
  { label: "Validation Loss", value: "0.31", emphasis: true },
  { label: "Validation Recall", value: "87.9%", success: true },
  { label: "Early Stopping", value: "2 / 10 patience" },
];

export const demoGraphAnalysis = {
  metrics: [
    { label: "Patient Nodes", value: "1,994" },
    { label: "Demo Edges", value: "15,952" },
    { label: "Average Degree", value: "8.0" },
    { label: "Density", value: "0.0080" },
    { label: "Components", value: "3" },
    { label: "Isolated Nodes", value: "0" },
  ],
  structuralMetrics: [
    { label: "Average Clustering", value: "0.41" },
    { label: "Homophily", value: "0.78" },
    { label: "Modularity", value: "0.64" },
  ],
  components: [
    { component: "Largest", patients: 1982 },
    { component: "Component 2", patients: 8 },
    { component: "Component 3", patients: 4 },
  ],
  degrees: [
    { degree: "3–5", patients: 180 },
    { degree: "6–7", patients: 580 },
    { degree: "8", patients: 700 },
    { degree: "9–11", patients: 470 },
    { degree: "12–15", patients: 54 },
    { degree: "16+", patients: 10 },
  ],
  edgeWeights: [
    { similarity: "0.65", share: 11 },
    { similarity: "0.72", share: 24 },
    { similarity: "0.80", share: 37 },
    { similarity: "0.85", share: 43 },
    { similarity: "0.90", share: 29 },
    { similarity: "0.95", share: 17 },
  ],
  checks: [
    { label: "Node feature integrity", status: "warning" },
    { label: "Edge integrity", status: "demo-pass" },
    { label: "Missing node features", status: "warning" },
    { label: "Invalid edge weights", status: "demo-pass" },
    { label: "Target leakage checks", status: "not-verified" },
    { label: "Identifier exclusion checks", status: "not-verified" },
    { label: "Dataset split integrity", status: "not-verified" },
  ] as const,
  readinessWarnings: [
    "No graph validation service is connected; structural checks are not verified.",
    "Target leakage, identifier exclusion, and label split integrity require backend validation.",
  ],
};
