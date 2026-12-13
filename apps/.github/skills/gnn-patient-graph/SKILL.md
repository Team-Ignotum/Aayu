---
name: gnn-patient-graph
description: Use when changing Aayu patient-similarity graph construction, graph-learning/GNN behavior, graph data contracts, or the patient graph visualization and its data flow.
---

# Patient graph workflow

## Verified implementation
- `apps/web/src/components/patient-graph/PatientSimilarityGraph.tsx` renders typed `PatientGraphData` with Cytoscape.
- `apps/web/src/components/patient-graph/mock-data.ts` supplies generated demo nodes and hand-authored edges to the design-system graph demo.
- `apps/api/app/graph` and `apps/api/app/ml` are currently empty scaffolding. No graph-building, similarity, or GNN model implementation was found.

## Workflow
1. Identify whether the task concerns visualization, graph construction, similarity calculation, or model training; do not conflate these layers.
2. Trace the actual graph source, node/edge types, feature generation, and consumers. Treat demo data and UI copy as presentation, not a production algorithm or privacy enforcement.
3. Verify feature columns, target/identifier exclusion, distance/similarity definitions, edge direction/weights, split strategy, and evaluation from implemented data and code before changing them.
4. Keep visualization changes within the existing Cytoscape component and shared design system unless the request requires an evidenced alternative.
5. Test graph invariants (valid endpoints, finite weights, expected directionality/threshold behavior) at the layer that actually constructs graph data, when that implementation and test harness exist.

## Anti-hallucination and validation
- A “GNN Visualization” label is not evidence that a GNN is trained or invoked.
- Do not invent patient features, graph algorithms, clinical meaning, privacy guarantees, or backend endpoints.
- Validate UI changes with frontend checks; validate graph/model behavior with focused tests against real contracts, not only a rendering demo.
