"use client";

import type { FormEventHandler } from "react";
import Link from "next/link";
import { Brain, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type GraphLayout = "fixed" | "circular";

interface PatientGraphExplorerControlsProps {
  patientQuery: string;
  searchMessage: string;
  onSearch: FormEventHandler<HTMLFormElement>;
  onPatientQueryChange: (value: string) => void;
  layout: GraphLayout;
  onLayoutChange: (value: GraphLayout) => void;
  neighbourhoodDepth: 1 | 2;
  onNeighbourhoodDepthChange: (value: 1 | 2) => void;
  maxVisibleNodes: number;
  onMaxVisibleNodesChange: (value: number) => void;
  minimumSimilarity: number;
  onMinimumSimilarityChange: (value: number) => void;
  visibleNodeCount: number;
  selectedPatientId: string;
  totalRecordCount: number;
}

const numberFormat = new Intl.NumberFormat("en-US");

export function PatientGraphExplorerControls({
  patientQuery,
  searchMessage,
  onSearch,
  onPatientQueryChange,
  layout,
  onLayoutChange,
  neighbourhoodDepth,
  onNeighbourhoodDepthChange,
  maxVisibleNodes,
  onMaxVisibleNodesChange,
  minimumSimilarity,
  onMinimumSimilarityChange,
  visibleNodeCount,
  selectedPatientId,
  totalRecordCount,
}: PatientGraphExplorerControlsProps) {
  return (
    <Card className="gap-4 p-4">
      <div className="space-y-1">
        <h1 className="text-sm font-semibold text-ink">Explorer Controls</h1>
        <p className="text-xs text-ink-muted">
          Find a patient and adjust the neighbourhood view.
        </p>
      </div>

      <form onSubmit={onSearch} className="space-y-2">
        <Label htmlFor="patient-node-search">Search Patient Node</Label>
        <div className="flex gap-2">
          <Input
            id="patient-node-search"
            value={patientQuery}
            onChange={(event) => onPatientQueryChange(event.target.value)}
            placeholder="e.g. P-0001"
            aria-describedby={searchMessage ? "patient-search-message" : undefined}
          />
          <Button
            type="submit"
            size="icon"
            variant="outline"
            aria-label="Search patient node"
          >
            <Search aria-hidden="true" />
          </Button>
        </div>
        {searchMessage && (
          <p
            id="patient-search-message"
            role="status"
            className="text-xs text-error"
          >
            {searchMessage}
          </p>
        )}
      </form>

      <div className="space-y-2">
        <Label htmlFor="graph-layout">Graph Layout</Label>
        <Select
          value={layout}
          onValueChange={(value) =>
            onLayoutChange(value === "circular" ? "circular" : "fixed")
          }
        >
          <SelectTrigger id="graph-layout" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="fixed">Fixed demo positions</SelectItem>
            <SelectItem value="circular">Circular</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="neighbourhood-depth">Neighbourhood Depth</Label>
        <Select
          value={String(neighbourhoodDepth)}
          onValueChange={(value) => {
            if (value === "1" || value === "2") {
              onNeighbourhoodDepthChange(value === "1" ? 1 : 2);
            }
          }}
        >
          <SelectTrigger id="neighbourhood-depth" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">One hop</SelectItem>
            <SelectItem value="2">Two hops</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="maximum-visible-nodes">Maximum Visible Nodes</Label>
        <Select
          value={String(maxVisibleNodes)}
          onValueChange={(value) => {
            const count = Number(value);
            if ([6, 9, 13].includes(count)) onMaxVisibleNodesChange(count);
          }}
        >
          <SelectTrigger id="maximum-visible-nodes" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[6, 9, 13].map((count) => (
              <SelectItem key={count} value={String(count)}>
                {count} nodes
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="minimum-similarity">Min. Edge Similarity</Label>
          <span className="font-mono text-xs font-medium text-module-graph">
            {minimumSimilarity.toFixed(2)}
          </span>
        </div>
        <input
          id="minimum-similarity"
          type="range"
          min={0.6}
          max={0.95}
          step={0.01}
          value={minimumSimilarity}
          onChange={(event) =>
            onMinimumSimilarityChange(Number(event.target.value))
          }
          className="w-full accent-module-graph"
        />
        <div className="flex justify-between text-[10px] text-ink-muted">
          <span>0.60</span>
          <span>0.95</span>
        </div>
      </div>

      <div className="rounded-lg border border-module-graph/20 bg-module-graph-soft p-3 text-on-module-graph-soft">
        <p className="text-xs font-semibold">Sampled View</p>
        <p className="mt-1 text-xs leading-4">
          Showing {visibleNodeCount} of at most {maxVisibleNodes} demo nodes
          around {selectedPatientId} from{" "}
          {numberFormat.format(totalRecordCount)} synthetic records.
        </p>
      </div>

      <p className="border-t border-border-subtle pt-3 text-xs leading-4 text-ink-muted">
        Similarity edges represent mathematical feature similarity only, not
        physical contact or verified clinical relationships.
      </p>
      <Button
        asChild
        className="w-full bg-module-graph text-white hover:bg-module-graph/90"
      >
        <Link href="/predictive-intelligence/patient-graph/generate/analysis/configure">
          <Brain aria-hidden="true" />
          Configure GNN (Demo)
        </Link>
      </Button>
    </Card>
  );
}
