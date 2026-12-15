export type ExplorerNode = {
  id: string;
  group: "neighbour" | "context";
  x: number;
  y: number;
  similarity: number;
  age: number;
  heartbeat: string;
  fatigue: string;
  exercise: string;
};

export type ExplorerEdge = {
  source: string;
  target: string;
  similarity: number;
};

export const ROOT_ID = "P-0001";

export const demoExplorerNodes: ExplorerNode[] = [
  { id: ROOT_ID, group: "neighbour", x: 400, y: 300, similarity: 1, age: 61, heartbeat: "Yes", fatigue: "Yes", exercise: "Sedentary" },
  { id: "P-0142", group: "neighbour", x: 270, y: 210, similarity: 0.91, age: 56, heartbeat: "No", fatigue: "Yes", exercise: "Moderate" },
  { id: "P-0388", group: "neighbour", x: 520, y: 205, similarity: 0.88, age: 64, heartbeat: "Yes", fatigue: "No", exercise: "Light" },
  { id: "P-0819", group: "neighbour", x: 570, y: 320, similarity: 0.85, age: 59, heartbeat: "No", fatigue: "Yes", exercise: "Sedentary" },
  { id: "P-0904", group: "neighbour", x: 235, y: 305, similarity: 0.83, age: 67, heartbeat: "Yes", fatigue: "No", exercise: "Light" },
  { id: "P-1031", group: "neighbour", x: 270, y: 425, similarity: 0.81, age: 52, heartbeat: "No", fatigue: "Yes", exercise: "Moderate" },
  { id: "P-1156", group: "neighbour", x: 455, y: 455, similarity: 0.79, age: 70, heartbeat: "Yes", fatigue: "Yes", exercise: "Sedentary" },
  { id: "P-1290", group: "neighbour", x: 585, y: 410, similarity: 0.76, age: 48, heartbeat: "No", fatigue: "No", exercise: "Active" },
  { id: "P-1762", group: "neighbour", x: 355, y: 180, similarity: 0.74, age: 63, heartbeat: "Yes", fatigue: "No", exercise: "Light" },
  { id: "P-0204", group: "context", x: 165, y: 150, similarity: 0.68, age: 54, heartbeat: "No", fatigue: "No", exercise: "Active" },
  { id: "P-0471", group: "context", x: 675, y: 145, similarity: 0.66, age: 72, heartbeat: "Yes", fatigue: "Yes", exercise: "Sedentary" },
  { id: "P-0621", group: "context", x: 680, y: 475, similarity: 0.64, age: 58, heartbeat: "No", fatigue: "Yes", exercise: "Light" },
  { id: "P-1730", group: "context", x: 160, y: 485, similarity: 0.62, age: 45, heartbeat: "No", fatigue: "No", exercise: "Active" },
];

export const demoExplorerEdges: ExplorerEdge[] = [
  ...demoExplorerNodes
    .filter((node) => node.id !== ROOT_ID && node.group === "neighbour")
    .map((node) => ({
      source: ROOT_ID,
      target: node.id,
      similarity: node.similarity,
    })),
  { source: "P-0142", target: "P-0204", similarity: 0.68 },
  { source: "P-0388", target: "P-0471", similarity: 0.66 },
  { source: "P-1290", target: "P-0621", similarity: 0.64 },
  { source: "P-1031", target: "P-1730", similarity: 0.62 },
];

export function getVisibleExplorerNodeIds(
  selectedPatientId: string,
  edges: ExplorerEdge[],
  minimumSimilarity: number,
  depth: 1 | 2,
  maxNodes: number,
) {
  const distances = new Map<string, number>([[selectedPatientId, 0]]);
  let frontier = [selectedPatientId];

  for (let hop = 1; hop <= depth; hop += 1) {
    const nextFrontier: string[] = [];
    for (const currentId of frontier) {
      for (const edge of edges) {
        if (edge.similarity < minimumSimilarity) continue;
        const nextId =
          edge.source === currentId
            ? edge.target
            : edge.target === currentId
              ? edge.source
              : null;
        if (nextId && !distances.has(nextId)) {
          distances.set(nextId, hop);
          nextFrontier.push(nextId);
        }
      }
    }
    frontier = nextFrontier;
  }

  return new Set(
    [...distances.entries()]
      .sort((left, right) => left[1] - right[1])
      .slice(0, Math.max(1, maxNodes))
      .map(([nodeId]) => nodeId),
  );
}
