"use client";

import { useState, type FormEvent } from "react";

import { Badge } from "@/components/ui/badge";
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
import { demoPatientGraphSummary } from "@/lib/patient-graph-demo-data";
import type {
  CommonGnnParameters,
  GnnArchitecture,
  GnnArchitectureParameters,
  GnnTrainingConfiguration,
  LearningStrategy,
} from "@/types/patient-graph-workflow";

interface ConfigurationFormValues {
  architecture: GnnArchitecture;
  learningStrategy: LearningStrategy;
  learningRate: string;
  dropout: string;
  epochs: string;
  earlyStoppingPatience: string;
  optimizer: CommonGnnParameters["optimizer"];
  weightDecay: string;
  batchSize: string;
  randomSeed: string;
  optimizationMetric: CommonGnnParameters["optimizationMetric"];
  convolutionLayers: string;
  hiddenDimensions: string;
  normalization: "none" | "batch" | "layer";
  attentionHeads: string;
  attentionDropout: string;
  headAggregation: "concat" | "mean";
  aggregation: "mean" | "pool" | "max";
  firstHopSamples: string;
  secondHopSamples: string;
}

const initialValues: ConfigurationFormValues = {
  architecture: "gcn",
  learningStrategy: "transductive",
  learningRate: "0.005",
  dropout: "0.3",
  epochs: "60",
  earlyStoppingPatience: "10",
  optimizer: "adam",
  weightDecay: "0.0001",
  batchSize: "128",
  randomSeed: "42",
  optimizationMetric: "recall",
  convolutionLayers: "2",
  hiddenDimensions: "64",
  normalization: "layer",
  attentionHeads: "4",
  attentionDropout: "0.1",
  headAggregation: "concat",
  aggregation: "mean",
  firstHopSamples: "15",
  secondHopSamples: "10",
};

const architectureInfo: Record<GnnArchitecture, { title: string; detail: string }> = {
  gcn: {
    title: "Graph Convolutional Network (GCN)",
    detail: "Combines information from connected nodes with graph convolution layers.",
  },
  gat: {
    title: "Graph Attention Network (GAT)",
    detail: "Uses attention heads to weight messages from neighbouring nodes.",
  },
  graphsage: {
    title: "GraphSAGE",
    detail: "Samples neighbourhoods and aggregates features for inductive use.",
  },
};

const numberFieldRules: Record<
  "learningRate" | "dropout" | "epochs" | "earlyStoppingPatience" | "weightDecay" | "batchSize" | "randomSeed" | "convolutionLayers" | "hiddenDimensions" | "attentionHeads" | "attentionDropout" | "firstHopSamples" | "secondHopSamples",
  { label: string; min: number; max: number; integer?: boolean }
> = {
  learningRate: { label: "Learning rate", min: 0.000001, max: 1 },
  dropout: { label: "Dropout", min: 0, max: 0.9 },
  epochs: { label: "Epochs", min: 1, max: 10000, integer: true },
  earlyStoppingPatience: { label: "Early stopping patience", min: 1, max: 1000, integer: true },
  weightDecay: { label: "Weight decay", min: 0, max: 1 },
  batchSize: { label: "Batch size", min: 1, max: 100000, integer: true },
  randomSeed: { label: "Random seed", min: 0, max: 4294967295, integer: true },
  convolutionLayers: { label: "Convolution layers", min: 1, max: 8, integer: true },
  hiddenDimensions: { label: "Hidden dimensions", min: 8, max: 512, integer: true },
  attentionHeads: { label: "Attention heads", min: 1, max: 32, integer: true },
  attentionDropout: { label: "Attention dropout", min: 0, max: 0.9 },
  firstHopSamples: { label: "First-hop samples", min: 1, max: 1000, integer: true },
  secondHopSamples: { label: "Second-hop samples", min: 1, max: 1000, integer: true },
};

interface GNNConfigurationFormProps {
  onSubmitConfiguration: (configuration: GnnTrainingConfiguration) => void;
}

export function GNNConfigurationForm({
  onSubmitConfiguration,
}: GNNConfigurationFormProps) {
  const [values, setValues] = useState(initialValues);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const update = <K extends keyof ConfigurationFormValues>(
    key: K,
    value: ConfigurationFormValues[K],
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
    setValidationErrors([]);
  };

  const validate = () => {
    const errors: string[] = [];
    const fields: (keyof typeof numberFieldRules)[] = [
      "learningRate",
      "dropout",
      "epochs",
      "earlyStoppingPatience",
      "weightDecay",
      "batchSize",
      "randomSeed",
      ...(values.architecture === "gcn"
        ? ["convolutionLayers", "hiddenDimensions"] as const
        : values.architecture === "gat"
          ? ["attentionHeads", "attentionDropout"] as const
          : ["firstHopSamples", "secondHopSamples"] as const),
    ];

    for (const field of fields) {
      const rule = numberFieldRules[field];
      const numericValue = Number(values[field]);
      if (
        values[field].trim() === "" ||
        !Number.isFinite(numericValue) ||
        numericValue < rule.min ||
        numericValue > rule.max ||
        (rule.integer && !Number.isInteger(numericValue))
      ) {
        errors.push(
          `${rule.label} must be ${rule.integer ? "an integer" : "a number"} from ${rule.min} to ${rule.max}.`,
        );
      }
    }
    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const architectureParameters: GnnArchitectureParameters =
      values.architecture === "gcn"
        ? {
            architecture: "gcn",
            convolutionLayers: Number(values.convolutionLayers),
            hiddenDimensions: Number(values.hiddenDimensions),
            normalization: values.normalization,
          }
        : values.architecture === "gat"
          ? {
              architecture: "gat",
              attentionHeads: Number(values.attentionHeads),
              attentionDropout: Number(values.attentionDropout),
              headAggregation: values.headAggregation,
            }
          : {
              architecture: "graphsage",
              aggregation: values.aggregation,
              firstHopSamples: Number(values.firstHopSamples),
              secondHopSamples: Number(values.secondHopSamples),
            };
    const common: CommonGnnParameters = {
      learningRate: Number(values.learningRate),
      dropout: Number(values.dropout),
      epochs: Number(values.epochs),
      earlyStoppingPatience: Number(values.earlyStoppingPatience),
      optimizer: values.optimizer,
      weightDecay: Number(values.weightDecay),
      batchSize: Number(values.batchSize),
      randomSeed: Number(values.randomSeed),
      optimizationMetric: values.optimizationMetric,
    };

    onSubmitConfiguration({
      architecture: values.architecture,
      learningStrategy: values.learningStrategy,
      common,
      architectureParameters,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Card className="gap-4 p-4 md:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-ink">GNN Architecture</h2>
            <p className="mt-1 text-xs text-ink-secondary">
              Choose one architecture to configure. No training engine is connected.
            </p>
          </div>
          <Badge variant="info">Demo configuration</Badge>
        </div>
        <Select
          value={values.architecture}
          onValueChange={(value) => {
            if (value === "gcn" || value === "gat" || value === "graphsage") {
              update("architecture", value);
              setValidationErrors([]);
            }
          }}
        >
          <SelectTrigger id="gnn-architecture" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(architectureInfo).map(([id, info]) => (
              <SelectItem key={id} value={id}>
                {info.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-xs leading-4 text-ink-secondary">
          {architectureInfo[values.architecture].detail}
        </p>
      </Card>

      <Card className="gap-4 p-4 md:p-5">
        <div>
          <h2 className="text-sm font-semibold text-ink">Learning Strategy</h2>
          <p className="mt-1 text-xs text-ink-secondary">
            Choose how the configured model would use graph nodes.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <StrategyOption
            title="Transductive Node Classification"
            description="Training and held-out nodes belong to one known graph; held-out labels must remain outside training loss."
            selected={values.learningStrategy === "transductive"}
            onClick={() => update("learningStrategy", "transductive")}
          />
          <StrategyOption
            title="Inductive Node Classification"
            description="Split patients before building the training reference graph; connect held-out features without exposing their labels."
            selected={values.learningStrategy === "inductive"}
            onClick={() => update("learningStrategy", "inductive")}
          />
        </div>
      </Card>

      <Card className="gap-4 p-4 md:p-5">
        <h2 className="text-sm font-semibold text-ink">
          {architectureInfo[values.architecture].title} Parameters
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {values.architecture === "gcn" && (
            <>
              <NumberField id="convolution-layers" label="Convolution Layers" value={values.convolutionLayers} onChange={(value) => update("convolutionLayers", value)} min={1} max={8} />
              <NumberField id="hidden-dimensions" label="Hidden Dimensions" value={values.hiddenDimensions} onChange={(value) => update("hiddenDimensions", value)} min={8} max={512} />
              <SelectField id="gcn-normalization" label="Normalization" value={values.normalization} onChange={(value) => {
                if (value === "none" || value === "batch" || value === "layer") update("normalization", value);
              }} options={[["none", "None"], ["batch", "Batch"], ["layer", "Layer"]]} />
            </>
          )}
          {values.architecture === "gat" && (
            <>
              <NumberField id="attention-heads" label="Attention Heads" value={values.attentionHeads} onChange={(value) => update("attentionHeads", value)} min={1} max={32} />
              <NumberField id="attention-dropout" label="Attention Dropout" value={values.attentionDropout} onChange={(value) => update("attentionDropout", value)} min={0} max={0.9} step={0.01} />
              <SelectField id="head-aggregation" label="Head Aggregation" value={values.headAggregation} onChange={(value) => {
                if (value === "concat" || value === "mean") update("headAggregation", value);
              }} options={[["concat", "Concatenate"], ["mean", "Mean"]]} />
            </>
          )}
          {values.architecture === "graphsage" && (
            <>
              <SelectField id="sage-aggregation" label="Aggregation Method" value={values.aggregation} onChange={(value) => {
                if (value === "mean" || value === "pool" || value === "max") update("aggregation", value);
              }} options={[["mean", "Mean"], ["pool", "Pooling"], ["max", "Max"]]} />
              <NumberField id="first-hop-samples" label="First-hop Samples" value={values.firstHopSamples} onChange={(value) => update("firstHopSamples", value)} min={1} max={1000} />
              <NumberField id="second-hop-samples" label="Second-hop Samples" value={values.secondHopSamples} onChange={(value) => update("secondHopSamples", value)} min={1} max={1000} />
            </>
          )}
        </div>
      </Card>

      <Card className="gap-4 p-4 md:p-5">
        <h2 className="text-sm font-semibold text-ink">Common Training Parameters</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <NumberField id="learning-rate" label="Learning Rate" value={values.learningRate} onChange={(value) => update("learningRate", value)} min={0.000001} max={1} step={0.001} />
          <NumberField id="dropout" label="Dropout" value={values.dropout} onChange={(value) => update("dropout", value)} min={0} max={0.9} step={0.01} />
          <NumberField id="epochs" label="Epochs" value={values.epochs} onChange={(value) => update("epochs", value)} min={1} max={10000} />
          <NumberField id="early-stopping" label="Early Stopping Patience" value={values.earlyStoppingPatience} onChange={(value) => update("earlyStoppingPatience", value)} min={1} max={1000} />
          <SelectField id="optimizer" label="Optimizer" value={values.optimizer} onChange={(value) => {
            if (value === "adam" || value === "adamw" || value === "sgd") update("optimizer", value);
          }} options={[["adam", "Adam"], ["adamw", "AdamW"], ["sgd", "SGD"]]} />
          <NumberField id="weight-decay" label="Weight Decay" value={values.weightDecay} onChange={(value) => update("weightDecay", value)} min={0} max={1} step={0.0001} />
          <NumberField id="batch-size" label="Batch Size" value={values.batchSize} onChange={(value) => update("batchSize", value)} min={1} max={100000} />
          <NumberField id="random-seed" label="Random Seed" value={values.randomSeed} onChange={(value) => update("randomSeed", value)} min={0} max={4294967295} />
          <SelectField id="optimization-metric" label="Optimization Metric" value={values.optimizationMetric} onChange={(value) => {
            if (value === "recall" || value === "f1" || value === "accuracy" || value === "precision") update("optimizationMetric", value);
          }} options={[["recall", "Recall"], ["f1", "F1 Score"], ["accuracy", "Accuracy"], ["precision", "Precision"]]} />
        </div>
      </Card>

      <Card className="gap-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-ink">
            Training Configuration Summary
          </h2>
          <Badge variant="warning">Illustrative · not submitted to a backend</Badge>
        </div>
        <dl className="grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-3">
          <SummaryValue
            label="Architecture"
            value={architectureInfo[values.architecture].title}
          />
          <SummaryValue
            label="Learning Strategy"
            value={values.learningStrategy}
          />
          <SummaryValue
            label="Architecture-Specific Settings"
            value={describeArchitectureSettings(values)}
          />
          <SummaryValue
            label="Optimizer / Learning Rate"
            value={`${values.optimizer} / ${values.learningRate}`}
          />
          <SummaryValue
            label="Dropout / Weight Decay"
            value={`${values.dropout} / ${values.weightDecay}`}
          />
          <SummaryValue
            label="Epochs / Early Stopping"
            value={`${values.epochs} / ${values.earlyStoppingPatience}`}
          />
          <SummaryValue
            label="Batch Size"
            value={`${values.batchSize} · demo setting`}
          />
          <SummaryValue
            label="Optimization Metric"
            value={values.optimizationMetric}
          />
          <SummaryValue label="Random Seed" value={values.randomSeed} />
        </dl>
        <p className="text-xs text-ink-muted">
          Graph: {demoPatientGraphSummary.version} · selected prepared dataset
          and graph metadata are synthetic.
        </p>
        <p className="text-xs text-ink-muted">
          Backend support for these parameters is not verified; values are not
          sent to a training engine.
        </p>
      </Card>

      {validationErrors.length > 0 && (
        <ul role="alert" className="list-inside list-disc rounded-md border border-error/20 bg-error-soft p-3 text-xs text-on-error-soft">
          {validationErrors.map((error) => <li key={error}>{error}</li>)}
        </ul>
      )}

      <div className="flex justify-end">
        <Button type="submit" className="bg-module-graph text-white">
          Continue to Demo Training Monitor
        </Button>
      </div>
    </form>
  );
}

function describeArchitectureSettings(values: ConfigurationFormValues) {
  if (values.architecture === "gcn") {
    return `${values.convolutionLayers} layers · ${values.hiddenDimensions} dimensions · ${values.normalization} normalization`;
  }
  if (values.architecture === "gat") {
    return `${values.attentionHeads} heads · ${values.attentionDropout} attention dropout · ${values.headAggregation} aggregation`;
  }
  return `${values.aggregation} aggregation · samples ${values.firstHopSamples}/${values.secondHopSamples}`;
}

function SummaryValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 space-y-1">
      <dt className="text-ink-muted">{label}</dt>
      <dd className="break-words font-medium text-ink">{value}</dd>
    </div>
  );
}

function StrategyOption({
  title,
  description,
  selected,
  onClick,
}: {
  title: string;
  description: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`rounded-lg border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
        selected
          ? "border-module-graph bg-module-graph-soft"
          : "border-border-subtle bg-surface-secondary"
      }`}
    >
      <span className="text-xs font-semibold text-ink">{title}</span>
      <span className="mt-1 block text-xs leading-4 text-ink-secondary">
        {description}
      </span>
    </button>
  );
}

function NumberField({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  min: number;
  max: number;
  step?: number;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs">{label}</Label>
      <Input
        id={id}
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-8 bg-surface-secondary font-mono text-xs"
      />
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: [string, string][];
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs">{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="h-8 w-full bg-surface-secondary text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map(([optionValue, optionLabel]) => (
            <SelectItem key={optionValue} value={optionValue}>
              {optionLabel}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
