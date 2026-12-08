import type {
  PatientCluster,
  PatientGraphData,
  PatientNode,
  RiskCategory,
} from "./types";

const clusterDefinitions: {
  cluster: PatientCluster;
  conditions: string[];
  riskCategories: RiskCategory[];
}[] = [
  {
    cluster: "cardiometabolic",
    conditions: ["Hypertension", "Type 2 Diabetes", "Obesity"],
    riskCategories: ["moderate", "high", "moderate", "low"],
  },
  {
    cluster: "vascular",
    conditions: ["High Cholesterol", "Peripheral Vascular Disease"],
    riskCategories: ["high", "moderate", "high", "moderate"],
  },
  {
    cluster: "mixed",
    conditions: ["Hypertension", "High Cholesterol", "Diabetes"],
    riskCategories: ["moderate", "low", "high", "moderate"],
  },
];

const nodes: PatientNode[] = Array.from({ length: 24 }, (_, index) => {
  const clusterIndex = Math.floor(index / 8);
  const definition = clusterDefinitions[clusterIndex];
  const patientNumber = index + 1;

  return {
    id: `P-${String(patientNumber).padStart(3, "0")}`,
    label: `Patient ${String(patientNumber).padStart(3, "0")}`,
    age: 35 + ((index * 7) % 40),
    ageGroup: index % 3 === 0 ? "35–44" : index % 3 === 1 ? "45–54" : "55–74",
    cluster: definition.cluster,
    riskCategory:
      definition.riskCategories[index % definition.riskCategories.length],
    conditions: definition.conditions.filter(
      (_, conditionIndex) => (index + conditionIndex) % 2 === 0,
    ),
  };
});

// Create strong connections within clusters and weaker
// connections between selected patients in different clusters.
const edges = [
  // Cardiometabolic cluster
  { source: "P-001", target: "P-002", weight: 0.96 },
  { source: "P-001", target: "P-003", weight: 0.89 },
  { source: "P-002", target: "P-004", weight: 0.91 },
  { source: "P-003", target: "P-005", weight: 0.86 },
  { source: "P-004", target: "P-006", weight: 0.88 },
  { source: "P-005", target: "P-007", weight: 0.93 },
  { source: "P-006", target: "P-008", weight: 0.87 },
  { source: "P-007", target: "P-008", weight: 0.9 },
  { source: "P-002", target: "P-007", weight: 0.82 },

  // Vascular cluster
  { source: "P-009", target: "P-010", weight: 0.95 },
  { source: "P-009", target: "P-011", weight: 0.88 },
  { source: "P-010", target: "P-012", weight: 0.91 },
  { source: "P-011", target: "P-013", weight: 0.87 },
  { source: "P-012", target: "P-014", weight: 0.9 },
  { source: "P-013", target: "P-015", weight: 0.92 },
  { source: "P-014", target: "P-016", weight: 0.85 },
  { source: "P-015", target: "P-016", weight: 0.89 },
  { source: "P-010", target: "P-015", weight: 0.83 },

  // Mixed cluster
  { source: "P-017", target: "P-018", weight: 0.94 },
  { source: "P-017", target: "P-019", weight: 0.88 },
  { source: "P-018", target: "P-020", weight: 0.9 },
  { source: "P-019", target: "P-021", weight: 0.86 },
  { source: "P-020", target: "P-022", weight: 0.91 },
  { source: "P-021", target: "P-023", weight: 0.89 },
  { source: "P-022", target: "P-024", weight: 0.87 },
  { source: "P-023", target: "P-024", weight: 0.93 },
  { source: "P-018", target: "P-023", weight: 0.84 },

  // Cross-cluster connections
  { source: "P-003", target: "P-010", weight: 0.72 },
  { source: "P-006", target: "P-019", weight: 0.68 },
  { source: "P-012", target: "P-021", weight: 0.74 },
  { source: "P-015", target: "P-024", weight: 0.7 },
] satisfies PatientGraphData["edges"];

export const patientGraphData: PatientGraphData = {
  nodes,
  edges,
};
