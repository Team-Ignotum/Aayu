export type PatientCluster = "cardiometabolic" | "vascular" | "mixed";

export type RiskCategory = "low" | "moderate" | "high";

export interface PatientNode {
  id: string;
  label: string;
  age: number;
  ageGroup: string;
  cluster: PatientCluster;
  riskCategory: RiskCategory;
  conditions: string[];
  similarityScore?: number;
}

export interface PatientEdge {
  source: string;
  target: string;
  weight: number;
}

export interface PatientGraphData {
  nodes: PatientNode[];
  edges: PatientEdge[];
}

export interface PatientGraphControlsState {
  similarityThreshold: number;
  selectedCluster: PatientCluster | "all";
  showLabels: boolean;
}
