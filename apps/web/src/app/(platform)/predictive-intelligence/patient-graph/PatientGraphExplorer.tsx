"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Maximize,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

import { PatientGraphExplorerBreadcrumbs } from "@/components/breadcrumbs/predictive-intelligence/patient-graph/PatientGraphExplorerBreadcrumbs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PatientGraphExplorerControls } from "./PatientGraphExplorerControls";
import type { GraphLayout } from "./PatientGraphExplorerControls";
import {
  demoExplorerEdges as edges,
  demoExplorerNodes as nodes,
  getVisibleExplorerNodeIds,
  ROOT_ID,
  type ExplorerNode,
} from "@/lib/patient-graph-explorer-demo-data";
import { demoPreparedDataset } from "@/lib/patient-graph-demo-data";
import { PatientGraphExplorerDetails } from "./PatientGraphExplorerDetails";

interface PatientGraphExplorerProps {
  showGraphAnalysisBreadcrumb?: boolean;
}

export function PatientGraphExplorer({
  showGraphAnalysisBreadcrumb = false,
}: PatientGraphExplorerProps) {
  const [patientQuery, setPatientQuery] = useState(ROOT_ID);
  const [selectedPatientId, setSelectedPatientId] = useState(ROOT_ID);
  const [layout, setLayout] = useState<GraphLayout>("fixed");
  const [minimumSimilarity, setMinimumSimilarity] = useState(0.72);
  const [neighbourhoodDepth, setNeighbourhoodDepth] = useState<1 | 2>(1);
  const [maxVisibleNodes, setMaxVisibleNodes] = useState(9);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [searchMessage, setSearchMessage] = useState("");

  const selectedPatient =
    nodes.find((node) => node.id === selectedPatientId) ?? nodes[0];
  const visibleNodeIds = getVisibleExplorerNodeIds(
    selectedPatientId,
    edges,
    minimumSimilarity,
    neighbourhoodDepth,
    maxVisibleNodes,
  );
  const visibleNodes = nodes.filter((node) => visibleNodeIds.has(node.id));
  const visibleEdges = edges.filter(
    (edge) =>
      edge.similarity >= minimumSimilarity &&
      visibleNodeIds.has(edge.source) &&
      visibleNodeIds.has(edge.target),
  );
  const selectedNeighbours = visibleEdges
    .filter(
      (edge) =>
        edge.source === selectedPatient.id || edge.target === selectedPatient.id,
    )
    .map((edge) => ({
      patient: nodes.find(
        (node) =>
          node.id ===
          (edge.source === selectedPatient.id ? edge.target : edge.source),
      ),
      similarity: edge.similarity,
    }))
    .filter(
      (entry): entry is { patient: ExplorerNode; similarity: number } =>
        entry.patient !== undefined,
    )
    .sort((left, right) => right.similarity - left.similarity);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const match = nodes.find(
      (node) => node.id.toLowerCase() === patientQuery.trim().toLowerCase(),
    );

    if (!match) {
      setSearchMessage("No sample node found. Try P-0001 or select a visible node.");
      return;
    }

    setSelectedPatientId(match.id);
    setPatientQuery(match.id);
    setSearchMessage("");
  };

  const selectNode = (node: ExplorerNode) => {
    setSelectedPatientId(node.id);
    setPatientQuery(node.id);
    setSearchMessage("");
  };

  const handleNodeKeyDown = (
    event: KeyboardEvent<SVGGElement>,
    node: ExplorerNode,
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectNode(node);
    }
  };

  const getPosition = (node: ExplorerNode) => {
    if (layout === "fixed") {
      return { x: node.x, y: node.y };
    }
    if (node.id === selectedPatientId) return { x: 400, y: 300 };

    const peers = visibleNodes.filter(
      (item) => item.id !== selectedPatientId,
    );
    const peerIndex = peers.findIndex((item) => item.id === node.id);
    const angle = (peerIndex / peers.length) * Math.PI * 2 - Math.PI / 2;
    const radius = node.group === "neighbour" ? 160 : 255;
    return {
      x: 400 + Math.cos(angle) * radius,
      y: 300 + Math.sin(angle) * radius,
    };
  };

  const getNode = (id: string) => nodes.find((node) => node.id === id);

  return (
    <main className="min-h-[calc(100dvh-3rem)] bg-main-bg p-3 md:p-4">
      <div className="mx-auto max-w-[1600px]">
        <PatientGraphExplorerBreadcrumbs
          showGraphAnalysis={showGraphAnalysisBreadcrumb}
        />

        <div className="grid gap-3 xl:min-h-[calc(100dvh-7rem)] xl:grid-cols-[240px_minmax(0,1fr)_240px]">
          <PatientGraphExplorerControls
            patientQuery={patientQuery}
            searchMessage={searchMessage}
            onSearch={handleSearch}
            onPatientQueryChange={(value) => {
              setPatientQuery(value);
              setSearchMessage("");
            }}
            layout={layout}
            onLayoutChange={setLayout}
            neighbourhoodDepth={neighbourhoodDepth}
            onNeighbourhoodDepthChange={setNeighbourhoodDepth}
            maxVisibleNodes={maxVisibleNodes}
            onMaxVisibleNodesChange={setMaxVisibleNodes}
            minimumSimilarity={minimumSimilarity}
            onMinimumSimilarityChange={setMinimumSimilarity}
            visibleNodeCount={visibleNodes.length}
            selectedPatientId={selectedPatientId}
            totalRecordCount={demoPreparedDataset.recordCount}
          />

          <Card className="min-h-[520px] min-w-0 gap-3 p-3 xl:min-h-0">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-3">
              <div className="flex flex-wrap items-center gap-3 text-xs text-ink-secondary">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-module-graph" />
                  Selected Node
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-primary" />
                  {neighbourhoodDepth}-Hop Neighbourhood
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Zoom in"
                  onClick={() => setZoom((current) => Math.min(1.8, current * 1.2))}
                  disabled={zoom >= 1.8}
                >
                  <ZoomIn aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Zoom out"
                  onClick={() => setZoom((current) => Math.max(0.6, current / 1.2))}
                  disabled={zoom <= 0.6}
                >
                  <ZoomOut aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Fit graph"
                  onClick={() => {
                    setZoom(1);
                    setPan({ x: 0, y: 0 });
                  }}
                >
                  <Maximize aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Pan up"
                  onClick={() => setPan((current) => ({ ...current, y: current.y + 24 }))}
                >
                  <ArrowUp aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Pan down"
                  onClick={() => setPan((current) => ({ ...current, y: current.y - 24 }))}
                >
                  <ArrowDown aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Pan left"
                  onClick={() => setPan((current) => ({ ...current, x: current.x + 24 }))}
                >
                  <ArrowLeft aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Pan right"
                  onClick={() => setPan((current) => ({ ...current, x: current.x - 24 }))}
                >
                  <ArrowRight aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Reset explorer view"
                  onClick={() => {
                    setZoom(1);
                    setPan({ x: 0, y: 0 });
                    setMinimumSimilarity(0.72);
                    setNeighbourhoodDepth(1);
                    setMaxVisibleNodes(9);
                  }}
                >
                  <RotateCcw aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="flex min-h-[440px] flex-1 items-center justify-center overflow-hidden rounded-lg border border-border-subtle bg-surface">
              <svg
                viewBox="0 0 800 600"
                role="group"
                aria-label="Sampled interactive patient similarity graph"
                className="h-full min-h-[440px] w-full"
              >
                <g transform={`translate(${400 + pan.x} ${300 + pan.y}) scale(${zoom}) translate(-400 -300)`}>
                  {visibleEdges.map((edge) => {
                    const source = getNode(edge.source);
                    const target = getNode(edge.target);
                    if (!source || !target) return null;
                    const sourcePosition = getPosition(source);
                    const targetPosition = getPosition(target);
                    const isPrimaryEdge =
                      edge.source === selectedPatientId ||
                      edge.target === selectedPatientId;

                    return (
                      <line
                        key={`${edge.source}-${edge.target}`}
                        x1={sourcePosition.x}
                        y1={sourcePosition.y}
                        x2={targetPosition.x}
                        y2={targetPosition.y}
                        strokeWidth={isPrimaryEdge ? 2 : 1}
                        className={
                          isPrimaryEdge
                            ? "stroke-module-graph"
                            : "stroke-border-subtle"
                        }
                      >
                        <title>
                          Similarity between {edge.source} and {edge.target}:{" "}
                          {edge.similarity.toFixed(2)}
                        </title>
                      </line>
                    );
                  })}

                  {visibleNodes.map((node) => {
                    const position = getPosition(node);
                    const isRoot = node.id === selectedPatientId;

                    return (
                      <g
                        key={node.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${node.id}${isRoot ? ", selected node" : `, similarity ${node.similarity.toFixed(2)}`}`}
                        aria-pressed={isRoot}
                        onClick={() => selectNode(node)}
                        onKeyDown={(event) => handleNodeKeyDown(event, node)}
                        className="cursor-pointer outline-none"
                      >
                        <title>
                          {node.id} · similarity {node.similarity.toFixed(2)}
                        </title>
                        <circle
                          cx={position.x}
                          cy={position.y}
                          r={isRoot ? 22 : 9}
                          className={
                            isRoot
                              ? "fill-module-graph stroke-surface"
                              : node.group === "context"
                                ? "fill-ink-muted/60 stroke-surface"
                                : "fill-primary stroke-surface"
                          }
                          strokeWidth={isRoot ? 3 : 2}
                        />
                        {(node.id === "P-0142" ||
                          node.id === "P-0388" ||
                          node.id === "P-0819") && (
                          <text
                            x={position.x + 14}
                            y={position.y - 10}
                            className="fill-ink-secondary font-mono text-[10px]"
                          >
                            {node.id} ({node.similarity.toFixed(2)})
                          </text>
                        )}
                        {isRoot && (
                          <text
                            x={position.x}
                            y={position.y + 4}
                            textAnchor="middle"
                            className="fill-white font-mono text-[10px] font-semibold"
                          >
                            {node.id}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>

            <p className="text-xs text-ink-muted">
              {demoPreparedDataset.recordCount.toLocaleString("en-US")} synthetic
              records · {visibleNodes.length} nodes shown · Select a node to
              inspect its demo profile
            </p>
          </Card>

          <PatientGraphExplorerDetails
            selectedPatient={selectedPatient}
            selectedNeighbours={selectedNeighbours}
            onSelectPatient={selectNode}
          />
        </div>
      </div>
    </main>
  );
}
