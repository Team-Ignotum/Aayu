"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import cytoscape, { type Core, type EventObject } from "cytoscape";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  HeartPulse,
  Network,
  UserRound,
  ZoomIn,
  ZoomOut,
  Maximize,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import type { PatientGraphData, PatientNode, PatientEdge } from "./types";

interface PatientSimilarityGraphProps {
  data: PatientGraphData;
  onPatientSelect?: (patient: PatientNode | null) => void;
}

interface SimilarPatient {
  patient: PatientNode;
  similarity: number;
}

export function PatientSimilarityGraph({
  data,
  onPatientSelect,
}: PatientSimilarityGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cyRef = useRef<Core | null>(null);

  const [selectedPatient, setSelectedPatient] = useState<PatientNode | null>(
    null,
  );

  const getSimilarPatients = useCallback(
    (patient: PatientNode | null): SimilarPatient[] => {
      if (!patient) return [];

      return data.edges
        .filter(
          (edge: PatientEdge) =>
            edge.source === patient.id || edge.target === patient.id,
        )
        .map((edge) => {
          const neighbourId =
            edge.source === patient.id ? edge.target : edge.source;

          const neighbour = data.nodes.find((node) => node.id === neighbourId);

          return neighbour
            ? {
                patient: neighbour,
                similarity: edge.weight,
              }
            : null;
        })
        .filter((item): item is SimilarPatient => item !== null)
        .sort((a, b) => b.similarity - a.similarity);
    },
    [data.edges, data.nodes],
  );

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const getCytoscapeColor = (token: string): string => {
      const tokenValue = getComputedStyle(container)
        .getPropertyValue(token)
        .trim();

      if (!tokenValue || !CSS.supports("color", tokenValue)) {
        throw new Error(`Invalid or missing Aayu color token: ${token}`);
      }

      const probe = document.createElement("span");
      probe.style.color = tokenValue;
      document.body.appendChild(probe);

      const resolvedColor = getComputedStyle(probe).color;
      probe.remove();

      return resolvedColor;
    };

    const clusterColors = {
      cardiometabolic: getCytoscapeColor("--color-chart-1"),
      vascular: getCytoscapeColor("--color-chart-2"),
      mixed: getCytoscapeColor("--color-chart-3"),
    };

    const graphColors = {
      surface: getCytoscapeColor("--color-surface"),
      border: getCytoscapeColor("--color-border-subtle"),
      warning: getCytoscapeColor("--color-warning"),
      highlight: getCytoscapeColor("--color-chart-2"),
    };

    const elements = [
      ...data.nodes.map((patient) => ({
        data: {
          id: patient.id,
          label: patient.id,
          cluster: patient.cluster,
          riskCategory: patient.riskCategory,
        },
      })),

      ...data.edges.map((edge, index) => ({
        data: {
          id: `edge-${index}`,
          source: edge.source,
          target: edge.target,
          weight: edge.weight,
        },
      })),
    ];

    const cy = cytoscape({
      container,
      elements,

      layout: {
        name: "cose",
        animate: false,
        fit: true,
        padding: 55,
        nodeRepulsion: () => 700000,
        idealEdgeLength: () => 140,
        edgeElasticity: () => 100,
        gravity: 0.15,
        componentSpacing: 120,
      },

      style: [
        {
          selector: "node",
          style: {
            width: 50,
            height: 50,
            label: "data(label)",
            "background-color": (element) =>
              clusterColors[
                element.data("cluster") as keyof typeof clusterColors
              ],
            color: graphColors.surface,
            "font-size": 11,
            "font-weight": 600,
            "text-valign": "center",
            "text-halign": "center",
            "border-width": 2,
            "border-color": graphColors.surface,
            "overlay-opacity": 0,
          },
        },
        {
          selector: "edge",
          style: {
            width: "mapData(weight, 0.65, 1, 1.5, 4)",
            "line-color": graphColors.border,
            "curve-style": "bezier",
            opacity: 0.8,
            "overlay-opacity": 0,
          },
        },
        {
          selector: "node:selected",
          style: {
            "border-width": 4,
            "border-color": graphColors.warning,
            width: 60,
            height: 60,
          },
        },
        {
          selector: ".faded",
          style: {
            opacity: 0.4,
          },
        },
        {
          selector: ".highlighted",
          style: {
            opacity: 1,
          },
        },
        {
          selector: "edge.highlighted",
          style: {
            "line-color": graphColors.highlight,
            width: 3.5,
            opacity: 1,
          },
        },
      ],

      minZoom: 0.3,
      maxZoom: 3,
    });

    cyRef.current = cy;

    // Fit the complete network into the available graph area.
    cy.fit(undefined, 55);
    cy.center();

    const handleNodeTap = (event: EventObject) => {
      const node = event.target;

      const patient = data.nodes.find((item) => item.id === node.id());

      if (!patient) return;

      setSelectedPatient(patient);
      onPatientSelect?.(patient);

      const connectedNodes = node.closedNeighborhood();

      cy.elements().removeClass("highlighted");
      cy.elements().addClass("faded");

      connectedNodes.removeClass("faded").addClass("highlighted");

      node.select();
    };

    const handleBackgroundTap = (event: EventObject) => {
      if (event.target !== cy) return;

      cy.elements().removeClass("faded highlighted");
      cy.nodes().unselect();

      setSelectedPatient(null);
      onPatientSelect?.(null);
    };

    cy.on("tap", "node", handleNodeTap);
    cy.on("tap", handleBackgroundTap);

    return () => {
      cy.removeListener("tap", "node", handleNodeTap);
      cy.removeListener("tap", handleBackgroundTap);

      cy.destroy();
      cyRef.current = null;
    };
  }, [data, onPatientSelect]);

  const zoomIn = () => {
    const cy = cyRef.current;
    if (!cy) return;

    cy.zoom({
      level: Math.min(cy.maxZoom(), cy.zoom() * 1.2),
      renderedPosition: {
        x: cy.width() / 2,
        y: cy.height() / 2,
      },
    });
  };

  const zoomOut = () => {
    const cy = cyRef.current;
    if (!cy) return;

    cy.zoom({
      level: Math.max(cy.minZoom(), cy.zoom() / 1.2),
      renderedPosition: {
        x: cy.width() / 2,
        y: cy.height() / 2,
      },
    });
  };

  const fitGraph = () => {
    const cy = cyRef.current;
    if (!cy) return;

    cy.fit(undefined, 55);
    cy.center();
  };

  const similarPatients = getSimilarPatients(selectedPatient);

  const clusterLabels: Record<string, string> = {
    cardiometabolic: "Cardiometabolic",
    vascular: "Vascular",
    mixed: "Mixed",
  };

  const riskStyles: Record<string, string> = {
    low: "bg-success/10 text-success",
    moderate: "bg-warning/10 text-warning",
    high: "bg-error/10 text-error",
  };

  const formatSimilarity = (value: number) => value.toFixed(2);

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
      {/* PATIENT SIMILARITY NETWORK */}

      <Card className="min-w-0">
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <CardTitle>Patient Similarity Network</CardTitle>

              <p className="text-sm text-ink-secondary">
                Explore patient relationships and similarity patterns.
              </p>
            </div>

            <Badge variant="graph">GNN Visualization</Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          {/* GRAPH CONTROLS */}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={zoomOut}
                aria-label="Zoom out"
              >
                <ZoomOut className="size-4" />
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={zoomIn}
                aria-label="Zoom in"
              >
                <ZoomIn className="size-4" />
              </Button>

              <Button variant="outline" size="sm" onClick={fitGraph}>
                <Maximize className="mr-1 size-4" />
                Fit graph
              </Button>
            </div>

            <span className="text-xs text-ink-muted">
              Scroll to zoom · Drag nodes to reposition
            </span>
          </div>

          {/* GRAPH CANVAS */}

          <div
            ref={containerRef}
            role="application"
            aria-label="Interactive patient similarity network"
            className="h-[680px] w-full overflow-hidden rounded-lg border border-border-subtle bg-surface-secondary"
          />

          {/* GRAPH SUMMARY */}

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <span>
              {data.nodes.length} patients · {data.edges.length} connections
            </span>

            <span>
              {selectedPatient
                ? `Selected: ${selectedPatient.id}`
                : "Select a patient to explore connections"}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* PATIENT DETAILS PANEL */}

      <Card className="min-w-0 h-fit xl:sticky xl:top-4">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <UserRound className="size-4 text-primary" />

            <span className="text-xs font-semibold uppercase tracking-wide text-primary">
              Patient Details
            </span>
          </div>

          <CardTitle className="text-xl">
            {selectedPatient ? selectedPatient.id : "No patient selected"}
          </CardTitle>

          <p className="text-sm text-ink-secondary">
            {selectedPatient
              ? "Selected patient profile and similarity information."
              : "Select a node in the network to view patient information."}
          </p>
        </CardHeader>

        <CardContent className="space-y-4">
          {selectedPatient ? (
            <>
              {/* PATIENT SUMMARY */}

              <div className="flex flex-wrap gap-2">
                <Badge variant="graph">
                  {clusterLabels[selectedPatient.cluster] ??
                    selectedPatient.cluster}
                </Badge>

                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
                    riskStyles[selectedPatient.riskCategory] ??
                    "bg-surface-secondary text-ink-secondary"
                  }`}
                >
                  {selectedPatient.riskCategory} risk
                </span>
              </div>

              {/* PATIENT ATTRIBUTES */}

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-ink-secondary">Age</span>

                  <span className="text-sm font-semibold tabular-nums">
                    {selectedPatient.age} years
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-ink-secondary">Age group</span>

                  <span className="text-sm font-medium">
                    {selectedPatient.ageGroup}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-ink-secondary">Cluster</span>

                  <span className="text-sm font-medium">
                    {clusterLabels[selectedPatient.cluster] ??
                      selectedPatient.cluster}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-ink-secondary">
                    Risk category
                  </span>

                  <span className="text-sm font-medium capitalize">
                    {selectedPatient.riskCategory}
                  </span>
                </div>
              </div>

              <div className="border-t border-border-subtle" />

              {/* CONDITIONS */}

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <HeartPulse className="size-4 text-ink-secondary" />

                  <h4 className="text-sm font-semibold">Patient Conditions</h4>
                </div>

                {selectedPatient.conditions.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {selectedPatient.conditions.map((condition) => (
                      <Badge key={condition} variant="secondary">
                        {condition}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-ink-muted">
                    No condition information available.
                  </p>
                )}
              </div>

              <div className="border-t border-border-subtle" />

              {/* CONNECTION SUMMARY */}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Network className="size-4 text-ink-secondary" />

                  <span className="text-sm text-ink-secondary">
                    Connected neighbours
                  </span>
                </div>

                <span className="text-sm font-semibold tabular-nums">
                  {similarPatients.length}
                </span>
              </div>

              <div className="border-t border-border-subtle" />

              {/* TOP SIMILAR PATIENTS */}

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Activity className="size-4 text-ink-secondary" />

                  <h4 className="text-sm font-semibold">
                    Top Similar Neighbours
                  </h4>
                </div>

                {similarPatients.length > 0 ? (
                  <div className="space-y-2">
                    {similarPatients.slice(0, 5).map((item, index) => (
                      <button
                        key={item.patient.id}
                        type="button"
                        onClick={() => {
                          const cy = cyRef.current;
                          if (!cy) return;

                          const node = cy.getElementById(item.patient.id);

                          if (node.empty()) return;

                          node.emit("tap");
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded-md border border-border-subtle bg-surface-secondary/50 px-3 py-2 text-left transition-colors hover:bg-surface-secondary"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-ink-muted">
                            {index + 1}.
                          </span>

                          <span className="font-mono text-xs font-medium">
                            {item.patient.id}
                          </span>
                        </div>

                        <span className="flex items-center gap-1 text-xs font-semibold text-primary tabular-nums">
                          {formatSimilarity(item.similarity)}
                          {index === 0 ? (
                            <ArrowUpRight className="size-3" />
                          ) : (
                            <ArrowDownRight className="size-3" />
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-ink-muted">
                    No connected patients available.
                  </p>
                )}
              </div>
            </>
          ) : (
            /* EMPTY STATE */

            <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-surface-secondary">
                <UserRound className="size-6 text-ink-muted" />
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium">Explore a patient</p>

                <p className="max-w-[220px] text-xs text-ink-muted">
                  Click any patient node in the network to view its profile,
                  conditions and similar neighbours.
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
