"use client";

import { useEffect, useRef, useState } from "react";
import cytoscape, { type Core } from "cytoscape";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import type { PatientGraphData, PatientNode } from "./types";

interface PatientSimilarityGraphProps {
  data: PatientGraphData;
  onPatientSelect?: (patient: PatientNode | null) => void;
}

const CLUSTER_COLORS = {
  cardiometabolic: "var(--color-chart-1)",
  vascular: "var(--color-chart-2)",
  mixed: "var(--color-chart-3)",
};

export function PatientSimilarityGraph({
  data,
  onPatientSelect,
}: PatientSimilarityGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cyRef = useRef<Core | null>(null);

  const [selectedPatient, setSelectedPatient] = useState<PatientNode | null>(
    null,
  );

  useEffect(() => {
    if (!containerRef.current) return;

    const cy = cytoscape({
      container: containerRef.current,

      elements: [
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
      ],

      layout: {
        name: "cose",
        animate: true,
        animationDuration: 700,
        nodeRepulsion: () => 450000,
        idealEdgeLength: () => 100,
        edgeElasticity: () => 100,
        gravity: 0.25,
        padding: 40,
      },

      style: [
        {
          selector: "node",
          style: {
            width: 34,
            height: 34,
            label: "data(label)",
            "background-color": (element) =>
              CLUSTER_COLORS[
                element.data("cluster") as keyof typeof CLUSTER_COLORS
              ],
            color: "var(--color-surface)",
            "font-size": 9,
            "font-weight": 600,
            "text-valign": "center",
            "text-halign": "center",
            "border-width": 2,
            "border-color": "var(--color-surface)",
            "overlay-opacity": 0,
          },
        },
        {
          selector: "edge",
          style: {
            width: "mapData(weight, 0.65, 1, 1, 5)",
            "line-color": "var(--color-border-subtle)",
            "curve-style": "bezier",
            opacity: 0.65,
            "overlay-opacity": 0,
          },
        },
        {
          selector: "node:selected",
          style: {
            "border-width": 4,
            "border-color": "var(--color-warning)",
            width: 43,
            height: 43,
          },
        },
        {
          selector: ".faded",
          style: {
            opacity: 0.12,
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
            "line-color": "var(--color-chart-2)",
            opacity: 1,
          },
        },
      ],

      minZoom: 0.3,
      maxZoom: 3,
      wheelSensitivity: 0.2,
    });

    cyRef.current = cy;

    cy.on("tap", "node", (event) => {
      const node = event.target;
      const patient = data.nodes.find((item) => item.id === node.id());

      if (!patient) return;

      setSelectedPatient(patient);
      onPatientSelect?.(patient);

      const connectedNodes = node.closedNeighborhood();

      cy.elements().addClass("faded");
      connectedNodes.removeClass("faded").addClass("highlighted");
      node.select();
    });

    cy.on("tap", (event) => {
      if (event.target !== cy) return;

      cy.elements().removeClass("faded highlighted");
      cy.nodes().unselect();

      setSelectedPatient(null);
      onPatientSelect?.(null);
    });

    return () => {
      cy.destroy();
      cyRef.current = null;
    };
  }, [data, onPatientSelect]);

  return (
    <Card className="min-w-0">
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <CardTitle>Patient Similarity Network</CardTitle>
            <p className="text-sm text-ink-secondary">
              Explore relationships between patients based on their similarity
              scores.
            </p>
          </div>

          <Badge variant="graph">GNN Visualization</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div
          ref={containerRef}
          role="application"
          aria-label="Interactive patient similarity network. Select a patient node to explore its connections."
          className="h-[520px] w-full overflow-hidden rounded-lg border border-border-subtle bg-surface-secondary"
        />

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
  );
}
