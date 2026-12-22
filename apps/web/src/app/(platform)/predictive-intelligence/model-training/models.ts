import {
  Activity,
  BrainCircuit,
  GitBranch,
  Network,
  UsersRound,
} from "lucide-react";

export const models = [
  {
    id: "logistic-regression",
    name: "Logistic Regression",
    description:
      "Linear baseline model that estimates class probabilities with clear feature coefficients.",
    complexity: "Low Complexity",
    complexityClass: "bg-success-soft text-on-success-soft",
    recommendation: "Recommended",
    icon: Activity,
    recommended: true,
    abbreviation: "LR",
  },
  {
    id: "support-vector-machine",
    name: "Support Vector Machine (SVM)",
    description:
      "Finds an optimal separating boundary across standardized patient feature spaces.",
    complexity: "Medium Complexity",
    complexityClass: "bg-primary-soft text-on-primary-soft",
    recommendation: "Recommended",
    icon: Network,
    recommended: true,
    abbreviation: "SVM",
  },
  {
    id: "random-forest",
    name: "Random Forest",
    description:
      "Ensemble of decision trees that captures non-linear symptom interactions and ranks feature importance.",
    complexity: "Medium Complexity",
    complexityClass: "bg-primary-soft text-on-primary-soft",
    recommendation: "Recommended",
    icon: GitBranch,
    recommended: true,
    abbreviation: "Random Forest",
  },
  {
    id: "knn",
    name: "K-Nearest Neighbors (KNN)",
    description:
      "Classifies each patient based on the most similar records in the training cohort.",
    complexity: "Low Complexity",
    complexityClass: "bg-success-soft text-on-success-soft",
    recommendation: "Optional",
    icon: UsersRound,
    recommended: false,
    abbreviation: "KNN",
  },
  {
    id: "decision-tree",
    name: "Decision Tree",
    description:
      "Single rule-based tree offering transparent if-then decision paths.",
    complexity: "Low Complexity",
    complexityClass: "bg-success-soft text-on-success-soft",
    recommendation: "Optional",
    icon: GitBranch,
    recommended: false,
    abbreviation: "Decision Tree",
  },
  {
    id: "multilayer-perceptron",
    name: "Multilayer Perceptron (MLP)",
    description:
      "Feedforward neural network suited for complex multi-feature patterns.",
    complexity: "Higher Complexity",
    complexityClass: "bg-warning-soft text-on-warning-soft",
    recommendation: "Optional",
    icon: BrainCircuit,
    recommended: false,
    abbreviation: "MLP",
  },
] as const;

export type ModelId = (typeof models)[number]["id"];

export const recommendedModelIds: ModelId[] = models
  .filter((model) => model.recommended)
  .map((model) => model.id);
