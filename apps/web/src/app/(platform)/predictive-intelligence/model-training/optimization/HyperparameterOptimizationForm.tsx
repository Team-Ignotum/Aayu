"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { models, type ModelId } from "../models";

interface HyperparameterOptimizationFormProps {
  selectedModelIds: ModelId[];
  experimentName: string;
}

interface SearchSpaceEntry {
  modelId: ModelId;
  parameter: string;
  values: string;
  scale: string;
}

const searchSpace: SearchSpaceEntry[] = [
  {
    modelId: "random-forest",
    parameter: "n_estimators",
    values: "100 – 500 (step 50)",
    scale: "Discrete",
  },
  {
    modelId: "random-forest",
    parameter: "max_depth",
    values: "4, 6, 8, 12, None",
    scale: "Categorical",
  },
  {
    modelId: "support-vector-machine",
    parameter: "C",
    values: "0.01 – 100.0",
    scale: "Log-Uniform",
  },
  {
    modelId: "support-vector-machine",
    parameter: "kernel",
    values: "rbf, linear",
    scale: "Categorical",
  },
  {
    modelId: "logistic-regression",
    parameter: "C",
    values: "0.001 – 10.0",
    scale: "Log-Uniform",
  },
  {
    modelId: "knn",
    parameter: "n_neighbors",
    values: "3 – 25 (step 2)",
    scale: "Discrete",
  },
  {
    modelId: "knn",
    parameter: "weights",
    values: "uniform, distance",
    scale: "Categorical",
  },
  {
    modelId: "decision-tree",
    parameter: "max_depth",
    values: "3, 5, 8, 12, None",
    scale: "Categorical",
  },
  {
    modelId: "decision-tree",
    parameter: "min_samples_split",
    values: "2 – 20 (step 2)",
    scale: "Discrete",
  },
  {
    modelId: "multilayer-perceptron",
    parameter: "hidden_layer_sizes",
    values: "(32), (64), (64, 32)",
    scale: "Categorical",
  },
  {
    modelId: "multilayer-perceptron",
    parameter: "alpha",
    values: "0.0001 – 0.1",
    scale: "Log-Uniform",
  },
];

const searchStrategies = [
  {
    value: "randomized-20",
    label: "Randomized Search (20 trials / model)",
    trialsPerModel: 20,
  },
  {
    value: "randomized-40",
    label: "Randomized Search (40 trials / model)",
    trialsPerModel: 40,
  },
  {
    value: "bayesian-20",
    label: "Bayesian Optimization (20 trials / model)",
    trialsPerModel: 20,
  },
];

export default function HyperparameterOptimizationForm({
  selectedModelIds,
  experimentName,
}: HyperparameterOptimizationFormProps) {
  const router = useRouter();
  const [strategy, setStrategy] = useState(searchStrategies[0].value);

  const selectedModels = models.filter((model) =>
    selectedModelIds.includes(model.id),
  );
  const selectedStrategy =
    searchStrategies.find((option) => option.value === strategy) ??
    searchStrategies[0];
  const selectedSearchSpace = searchSpace.filter((entry) =>
    selectedModelIds.includes(entry.modelId),
  );
  const hasValidSearchSpace =
    selectedModels.length > 0 &&
    selectedModels.every((model) =>
      selectedSearchSpace.some((entry) => entry.modelId === model.id),
    );
  const totalTrials = selectedModels.length * selectedStrategy.trialsPerModel;
  const crossValidationFits = totalTrials * 5;

  function openTrainingMonitor() {
    const params = new URLSearchParams({
      models: selectedModelIds.join(","),
      experiment: experimentName,
      trials: String(selectedStrategy.trialsPerModel),
      strategy: selectedStrategy.label,
    });
    router.push(
      `/predictive-intelligence/model-training/monitor?${params.toString()}`,
    );
  }

  return (
    <main className="min-h-[calc(100dvh-48px)] bg-main-bg">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 p-4 sm:p-6 lg:p-8">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-[28px] leading-8.5 font-semibold text-ink">
              Hyperparameter Optimization
            </h1>
            <p className="mt-1 max-w-3xl text-sm leading-5 text-ink-secondary">
              Configure search strategy, parameter ranges, and trial budget for{" "}
              <span className="font-medium text-ink">{experimentName}</span>.
            </p>
          </div>
          <Button
            type="button"
            className="shrink-0 self-start"
            onClick={openTrainingMonitor}
          >
            <Play aria-hidden="true" />
            Start Training Job
          </Button>
        </header>

        <section
          aria-label="Optimization settings and status"
          className="grid gap-3 md:grid-cols-3"
        >
          <Card className="gap-2 p-4">
            <Label htmlFor="search-strategy" className="text-xs text-ink-muted">
              Search Strategy
            </Label>
            <Select value={strategy} onValueChange={setStrategy}>
              <SelectTrigger
                id="search-strategy"
                aria-label="Search strategy"
                className="h-9 text-xs"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {searchStrategies.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Card>

          <Card className="gap-1.5 p-4">
            <p className="text-xs text-ink-muted">Estimated Total Trials</p>
            <p aria-live="polite" className="text-sm font-semibold text-ink">
              {totalTrials} trials ({crossValidationFits} CV fits)
            </p>
          </Card>

          <Card className="gap-1.5 p-4">
            <p className="text-xs text-ink-muted">Configuration Status</p>
            <p
              aria-live="polite"
              className={`flex items-center gap-1.5 text-xs font-medium ${
                hasValidSearchSpace ? "text-on-success-soft" : "text-error"
              }`}
            >
              {hasValidSearchSpace ? (
                <CheckCircle2 size={14} aria-hidden="true" />
              ) : null}
              {hasValidSearchSpace
                ? "Valid Search Space"
                : "Search space needs configuration"}
            </p>
          </Card>
        </section>

        <Card className="gap-0 p-0">
          <div className="border-b border-border-subtle px-4 py-3">
            <h2 className="text-base font-semibold leading-6 text-ink">
              Algorithm Search Space
            </h2>
          </div>
          <Table className="min-w-175">
            <TableHeader>
              <TableRow>
                <TableHead>Algorithm</TableHead>
                <TableHead>Parameter</TableHead>
                <TableHead>Search Range / Values</TableHead>
                <TableHead>Scale</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {selectedSearchSpace.length > 0 ? (
                selectedSearchSpace.map((entry) => {
                  const model = models.find(
                    (selectedModel) => selectedModel.id === entry.modelId,
                  );

                  return (
                    <TableRow key={`${entry.modelId}-${entry.parameter}`}>
                      <TableCell className="font-medium">
                        {model?.name.replace(/ \(.*\)$/, "")}
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        {entry.parameter}
                      </TableCell>
                      <TableCell>{entry.values}</TableCell>
                      <TableCell>{entry.scale}</TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-20 text-center text-ink-muted"
                  >
                    Select at least one algorithm to view its search space.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Card>

        <p role="note" className="text-xs leading-4 text-ink-muted">
          Estimates use 5-fold cross-validation. Search ranges are illustrative
          defaults; starting a job requires a connected training service.
        </p>
      </div>

    </main>
  );
}
