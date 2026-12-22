"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { demoPreparedDataset } from "@/lib/patient-graph-demo-data";
import type {
  EdgeWeighting,
  GraphConstructionMethod,
  SimilarityMeasure,
} from "@/types/patient-graph-workflow";

export const similarityOptions = [
  {
    value: "cosine",
    label: "Cosine Similarity (Recommended)",
    short: "Cosine",
  },
  { value: "euclidean", label: "Euclidean Distance", short: "Euclidean" },
  {
    value: "gower",
    label: "Gower Similarity (Mixed Types)",
    short: "Gower",
  },
] as const;

export const constructionOptions = [
  { value: "knn", label: "K-Nearest-Neighbour (KNN)" },
  { value: "mutual-knn", label: "Mutual KNN Graph" },
  { value: "threshold", label: "Threshold-Based Graph" },
] as const;

export const weightingOptions = [
  { value: "weighted", label: "Weighted by Similarity Score" },
  { value: "unweighted", label: "Unweighted (Binary)" },
] as const;

interface GraphParameterFormProps {
  configurationName: string;
  onConfigurationNameChange: (value: string) => void;
  similarityMeasure: SimilarityMeasure;
  onSimilarityMeasureChange: (value: SimilarityMeasure) => void;
  constructionMethod: GraphConstructionMethod;
  onConstructionMethodChange: (value: GraphConstructionMethod) => void;
  neighbourInput: string;
  onNeighbourInputChange: (value: string) => void;
  edgeWeighting: EdgeWeighting;
  onEdgeWeightingChange: (value: EdgeWeighting) => void;
  directedness: "directed" | "undirected";
  onDirectednessChange: (value: "directed" | "undirected") => void;
  symmetrization: "union" | "mutual";
  onSymmetrizationChange: (value: "union" | "mutual") => void;
  minimumSimilarity: string;
  onMinimumSimilarityChange: (value: string) => void;
  selfLoops: boolean;
  onSelfLoopsChange: (value: boolean) => void;
}

export function GraphParameterForm({
  configurationName,
  onConfigurationNameChange,
  similarityMeasure,
  onSimilarityMeasureChange,
  constructionMethod,
  onConstructionMethodChange,
  neighbourInput,
  onNeighbourInputChange,
  edgeWeighting,
  onEdgeWeightingChange,
  directedness,
  onDirectednessChange,
  symmetrization,
  onSymmetrizationChange,
  minimumSimilarity,
  onMinimumSimilarityChange,
  selfLoops,
  onSelfLoopsChange,
}: GraphParameterFormProps) {
  const handleConstructionChange = (value: string) => {
    const option = constructionOptions.find((item) => item.value === value);
    if (!option) return;
    onConstructionMethodChange(option.value);
    if (option.value === "mutual-knn") onSymmetrizationChange("mutual");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Graph Parameters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="graph-configuration-name">
            Graph Configuration Name
          </Label>
          <Input
            id="graph-configuration-name"
            value={configurationName}
            onChange={(event) => onConfigurationNameChange(event.target.value)}
            placeholder="Enter configuration name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="similarity-measure">Similarity Measure</Label>
          <Select
            value={similarityMeasure}
            onValueChange={(value) => {
              const option = similarityOptions.find(
                (item) => item.value === value,
              );
              if (option) onSimilarityMeasureChange(option.value);
            }}
          >
            <SelectTrigger id="similarity-measure" className="w-full">
              <SelectValue placeholder="Select a similarity measure" />
            </SelectTrigger>
            <SelectContent>
              {similarityOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="construction-method">Construction Method</Label>
          <Select
            value={constructionMethod}
            onValueChange={handleConstructionChange}
          >
            <SelectTrigger id="construction-method" className="w-full">
              <SelectValue placeholder="Select a construction method" />
            </SelectTrigger>
            <SelectContent>
              {constructionOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="neighbourhood-size">Neighbourhood Size (k)</Label>
          <Input
            id="neighbourhood-size"
            type="number"
            inputMode="numeric"
            min={1}
            max={demoPreparedDataset.recordCount - 1}
            value={neighbourInput}
            onChange={(event) => onNeighbourInputChange(event.target.value)}
            disabled={constructionMethod === "threshold"}
          />
          <p className="text-xs leading-4 text-ink-muted">
            Number of nearest neighbours connected to each patient node.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="edge-weighting">Edge Weighting</Label>
          <Select
            value={edgeWeighting}
            onValueChange={(value) => {
              const option = weightingOptions.find(
                (item) => item.value === value,
              );
              if (option) onEdgeWeightingChange(option.value);
            }}
          >
            <SelectTrigger id="edge-weighting" className="w-full">
              <SelectValue placeholder="Select an edge weighting" />
            </SelectTrigger>
            <SelectContent>
              {weightingOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="graph-direction">Graph Direction</Label>
          <Select
            value={directedness}
            onValueChange={(value) => {
              if (value === "directed" || value === "undirected") {
                onDirectednessChange(value);
                if (value === "directed") onSymmetrizationChange("union");
              }
            }}
          >
            <SelectTrigger id="graph-direction" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="undirected">Undirected</SelectItem>
              <SelectItem value="directed">Directed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="knn-symmetrization">KNN Symmetrization</Label>
          <Select
            value={symmetrization}
            onValueChange={(value) => {
              if (value === "union" || value === "mutual") {
                onSymmetrizationChange(value);
              }
            }}
            disabled={directedness === "directed" || constructionMethod !== "knn"}
          >
            <SelectTrigger id="knn-symmetrization" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="union">Union KNN</SelectItem>
              <SelectItem value="mutual">Mutual KNN</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="minimum-similarity">
            Minimum Similarity Threshold
          </Label>
          <Input
            id="minimum-similarity"
            type="number"
            min={0}
            max={1}
            step={0.01}
            value={minimumSimilarity}
            onChange={(event) => onMinimumSimilarityChange(event.target.value)}
            disabled={constructionMethod !== "threshold"}
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-ink-secondary">
          <input
            type="checkbox"
            checked={selfLoops}
            onChange={(event) => onSelfLoopsChange(event.target.checked)}
            className="size-4 accent-module-graph"
          />
          Include self-loops
        </label>

        <div className="flex items-center gap-2 text-xs leading-4 text-ink-muted">
          <Badge variant="warning">Demo options</Badge>
          Backend support for these settings has not been verified.
        </div>
      </CardContent>
    </Card>
  );
}
