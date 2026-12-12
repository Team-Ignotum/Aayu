"use client";

import { useState } from "react";
import { Clock, Network, ShieldCheck, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GraphNeighbourhoodPreview } from "@/components/patient-graph/GraphNeighbourhoodPreview";
import { PatientGraphGenerationResults } from "./PatientGraphGenerationResults";

const DATASET_NODE_COUNT = 1994;
const PREVIEW_CLUSTER_SIZE = 12;

const similarityOptions = [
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

const constructionOptions = [
  { value: "knn", label: "K-Nearest-Neighbour (KNN)" },
  { value: "mutual-knn", label: "Mutual KNN Graph" },
  { value: "threshold", label: "Threshold-Based Graph" },
] as const;

const weightingOptions = [
  { value: "weighted", label: "Weighted by Similarity Score" },
  { value: "unweighted", label: "Unweighted (Binary)" },
] as const;

export default function PatientGraphConstructionPage() {
  const [isGenerated, setIsGenerated] = useState(false);
  const [configurationName, setConfigurationName] = useState(
    "IHD-Cosine-KNN8-v1",
  );
  const [dataset, setDataset] = useState("ihd-lifestyle-symptom");
  const [similarityMeasure, setSimilarityMeasure] = useState("cosine");
  const [constructionMethod, setConstructionMethod] = useState("knn");
  const [neighbourInput, setNeighbourInput] = useState("8");
  const [edgeWeighting, setEdgeWeighting] = useState("weighted");

  const neighbourCount = Math.max(
    1,
    Math.min(50, Number(neighbourInput) || 1),
  );

  const similarityLabel =
    similarityOptions.find((option) => option.value === similarityMeasure)
      ?.short ?? "Cosine";
  const similarityDisplayLabel =
    similarityOptions.find((option) => option.value === similarityMeasure)
      ?.label ?? similarityOptions[0].label;
  const constructionLabel =
    constructionOptions.find((option) => option.value === constructionMethod)
      ?.label ?? constructionOptions[0].label;
  const edgeWeightingLabel =
    weightingOptions.find((option) => option.value === edgeWeighting)?.label ??
    weightingOptions[0].label;

  const estimatedEdges = DATASET_NODE_COUNT * neighbourCount;
  const estimatedBuildTime = (estimatedEdges / 3800).toFixed(1);

  const nodeFormatter = new Intl.NumberFormat("en-US");

  if (isGenerated) {
    return (
      <PatientGraphGenerationResults
        configurationName={configurationName}
        similarityLabel={similarityDisplayLabel}
        constructionLabel={constructionLabel}
        edgeWeightingLabel={edgeWeightingLabel}
        neighbourCount={neighbourCount}
        onEditParameters={() => setIsGenerated(false)}
        onPatientGraphsClick={() => setIsGenerated(false)}
      />
    );
  }

  return (
    <main className="min-h-[calc(100dvh-3rem)] bg-main-bg p-5 md:p-8">
      <div className="mx-auto max-w-[1440px] space-y-5">
        {/* PAGE HEADER */}

        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-[28px] leading-[34px] font-semibold tracking-[-0.4px] text-ink">
              Patient Similarity Graph Construction
            </h1>

            <p className="max-w-2xl text-sm leading-5 text-ink-secondary">
              Connect patient records by shared lifestyle and symptom profiles
              to enable graph-based learning.
            </p>
          </div>

          <Button
            type="button"
            onClick={() => setIsGenerated(true)}
            className="h-10 gap-2 bg-module-graph px-4 text-white hover:bg-module-graph/90"
          >
            <Sparkles className="size-4" />
            Generate Patient Graph
          </Button>
        </header>

        {/* LEAKAGE AND PRIVACY GUARD */}

        <div className="flex items-start gap-3 rounded-lg border border-module-graph/20 bg-module-graph-soft p-4 text-on-module-graph-soft">
          <ShieldCheck className="mt-0.5 size-5 shrink-0" />

          <p className="text-sm leading-5">
            <span className="font-semibold">Leakage &amp; Privacy Guard:</span>{" "}
            Target labels (<span className="font-mono">ihd_status</span>) and
            patient identifiers (<span className="font-mono">patient_ref</span>)
            are strictly excluded from similarity calculations. Only the 9
            selected predictor features are used.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
          {/* GRAPH PARAMETERS */}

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
                  onChange={(event) =>
                    setConfigurationName(event.target.value)
                  }
                  placeholder="Enter configuration name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="source-dataset">Source Dataset</Label>

                <Select value={dataset} onValueChange={setDataset}>
                  <SelectTrigger id="source-dataset" className="w-full">
                    <SelectValue placeholder="Select a dataset" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="ihd-lifestyle-symptom">
                      IHD Lifestyle &amp; Symptom (
                      {nodeFormatter.format(DATASET_NODE_COUNT)} nodes)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="similarity-measure">Similarity Measure</Label>

                <Select
                  value={similarityMeasure}
                  onValueChange={setSimilarityMeasure}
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
                <Label htmlFor="construction-method">
                  Construction Method
                </Label>

                <Select
                  value={constructionMethod}
                  onValueChange={setConstructionMethod}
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
                <Label htmlFor="neighbourhood-size">
                  Neighbourhood Size (k)
                </Label>

                <Input
                  id="neighbourhood-size"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={50}
                  value={neighbourInput}
                  onChange={(event) =>
                    setNeighbourInput(
                      event.target.value.replace(/\D/g, "").slice(0, 2),
                    )
                  }
                />

                <p className="text-xs leading-4 text-ink-muted">
                  Number of nearest neighbours connected to each patient node.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edge-weighting">Edge Weighting</Label>

                <Select
                  value={edgeWeighting}
                  onValueChange={setEdgeWeighting}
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

              <div className="space-y-2 border-t border-border-subtle pt-4 text-xs leading-5 text-ink-secondary">
                <p>
                  <span className="font-semibold text-ink">Patient Nodes:</span>{" "}
                  Each node represents one anonymized patient record (n ={" "}
                  {nodeFormatter.format(DATASET_NODE_COUNT)}).
                </p>

                <p>
                  <span className="font-semibold text-ink">Graph Edges:</span>{" "}
                  Links connect patients with the closest symptom &amp;
                  lifestyle profiles.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* SAMPLED NEIGHBOURHOOD PREVIEW */}

          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <CardTitle>Sampled Neighbourhood Preview</CardTitle>

                  <p className="text-sm text-ink-secondary">
                    Previewing {PREVIEW_CLUSTER_SIZE}-node local cluster (k ={" "}
                    {neighbourCount}, {similarityLabel})
                  </p>
                </div>

                <Badge variant="graph">Preview</Badge>
              </div>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col gap-4">
              <div className="flex min-h-[320px] flex-1 items-center justify-center overflow-hidden rounded-lg border border-border-subtle bg-surface-secondary p-4">
                <GraphNeighbourhoodPreview
                  neighbourCount={neighbourCount}
                  similarityLabel={similarityLabel}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-md border border-border-subtle bg-surface-secondary p-3">
                  <div className="flex items-center gap-1.5 text-xs text-ink-muted">
                    <Network className="size-3.5" />
                    Est. Edges
                  </div>

                  <p className="mt-1 text-sm font-semibold tabular-nums text-ink">
                    ~{nodeFormatter.format(estimatedEdges)}
                  </p>
                </div>

                <div className="rounded-md border border-border-subtle bg-surface-secondary p-3">
                  <div className="flex items-center gap-1.5 text-xs text-ink-muted">
                    <Clock className="size-3.5" />
                    Est. Build Time
                  </div>

                  <p className="mt-1 text-sm font-semibold tabular-nums text-ink">
                    ~{estimatedBuildTime}s
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
