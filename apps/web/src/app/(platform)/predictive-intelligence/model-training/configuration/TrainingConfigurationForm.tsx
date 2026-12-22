"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";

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

import { models, type ModelId } from "../models";

interface TrainingConfigurationFormProps {
  selectedModelIds: ModelId[];
}

const metrics = [
  { value: "recall", label: "Recall (Sensitivity)" },
  { value: "roc-auc", label: "ROC-AUC" },
  { value: "f1-score", label: "F1 Score" },
  { value: "precision", label: "Precision" },
];

const resourceProfiles = [
  {
    value: "standard-cpu",
    label: "Standard CPU Worker (4 vCPU, 8 GB RAM) — Est. 3 mins",
  },
  {
    value: "high-memory-cpu",
    label: "High-memory CPU Worker (8 vCPU, 32 GB RAM) — Est. 2 mins",
  },
];

export default function TrainingConfigurationForm({
  selectedModelIds,
}: TrainingConfigurationFormProps) {
  const router = useRouter();
  const selectedModels = models.filter((model) =>
    selectedModelIds.includes(model.id),
  );
  const [experimentName, setExperimentName] = useState(
    "EXP-005 — IHD Conventional ML Benchmark",
  );
  const [metric, setMetric] = useState("recall");
  const [randomSeed, setRandomSeed] = useState("42");
  const [resourceProfile, setResourceProfile] = useState("standard-cpu");
  const [saveMessage, setSaveMessage] = useState("");

  const estimatedWorkload = (selectedModels.length * 0.73).toFixed(1);
  const selectedMetric =
    metrics.find((option) => option.value === metric)?.label ?? metrics[0].label;
  const selectedResource =
    resourceProfiles.find((profile) => profile.value === resourceProfile)
      ?.label ?? resourceProfiles[0].label;

  function openOptimizationSettings() {
    const params = new URLSearchParams({
      models: selectedModelIds.join(","),
      experiment: experimentName,
      metric,
      seed: randomSeed,
      resource: resourceProfile,
    });
    router.push(
      `/predictive-intelligence/model-training/optimization?${params.toString()}`,
    );
  }

  function saveReusableConfiguration() {
    setSaveMessage("");

    try {
      window.localStorage.setItem(
        "aayu.reusable-training-config",
        JSON.stringify({
          experimentName,
          metric,
          randomSeed,
          resourceProfile,
          selectedModelIds,
        }),
      );
      setSaveMessage("Configuration saved in this browser.");
    } catch (error) {
      console.error("Could not save the reusable training configuration.", error);
      setSaveMessage(
        `Could not save configuration: ${
          error instanceof Error ? error.message : "browser storage is unavailable"
        }`,
      );
    }
  }

  return (
    <main className="min-h-[calc(100dvh-48px)] bg-main-bg">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 p-4 sm:p-6 lg:p-8">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-[28px] leading-8.5 font-semibold text-ink">
              Training Configuration
            </h1>
            <p className="mt-1 max-w-3xl text-sm leading-5 text-ink-secondary">
              Review experiment settings, optimization metric, and compute
              allocation before training.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 sm:shrink-0">
            <Button
              type="button"
              variant="outline"
              onClick={saveReusableConfiguration}
            >
              <Save aria-hidden="true" />
              Save Reusable Config
            </Button>
            <Button
              type="button"
              onClick={openOptimizationSettings}
            >
              Configure Optimization
            </Button>
          </div>
        </header>

        {saveMessage && (
          <p
            role={saveMessage.startsWith("Could not") ? "alert" : "status"}
            className={`text-xs ${
              saveMessage.startsWith("Could not")
                ? "text-error"
                : "text-on-success-soft"
            }`}
          >
            {saveMessage}
          </p>
        )}

        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(280px,1fr)]">
          <Card className="gap-4 p-4 sm:p-5">
            <h2 className="text-base font-semibold leading-6 text-ink">
              Experiment Parameters
            </h2>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="experiment-name">Experiment Name</Label>
                <Input
                  id="experiment-name"
                  value={experimentName}
                  onChange={(event) => setExperimentName(event.target.value)}
                  className="h-9 text-xs"
                  required
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(120px,0.6fr)]">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="optimization-metric">
                    Primary Optimization Metric
                  </Label>
                  <Select value={metric} onValueChange={setMetric}>
                    <SelectTrigger
                      id="optimization-metric"
                      aria-label="Primary optimization metric"
                      className="h-9 text-xs"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {metrics.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="random-seed">Random Seed</Label>
                  <Input
                    id="random-seed"
                    type="number"
                    min="0"
                    value={randomSeed}
                    onChange={(event) => setRandomSeed(event.target.value)}
                    className="h-9 text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="resource-profile">Compute Resource Profile</Label>
                <Select
                  value={resourceProfile}
                  onValueChange={setResourceProfile}
                >
                  <SelectTrigger
                    id="resource-profile"
                    aria-label="Compute resource profile"
                    className="h-9 text-xs"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {resourceProfiles.map((profile) => (
                      <SelectItem key={profile.value} value={profile.value}>
                        {profile.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          <Card className="gap-4 p-4 sm:p-5">
            <h2 className="text-base font-semibold leading-6 text-ink">
              Experiment Summary
            </h2>
            <dl className="flex flex-col gap-3 text-xs">
              <SummaryRow
                label="Dataset"
                value="IHD Lifestyle & Symptom (v1.2)"
              />
              <SummaryRow label="Training Partition" value="70% (396 records)" />
              <SummaryRow label="Cross-Validation" value="5-Fold Stratified" />
              <SummaryRow label="Selected Features" value="9 predictors" />
              <SummaryRow
                label="Algorithms"
                value={selectedModels.map((model) => model.abbreviation).join(", ")}
              />
              <SummaryRow
                label="Primary Metric"
                value={selectedMetric}
              />
              <SummaryRow
                label="Compute Profile"
                value={selectedResource.split(" — ")[0]}
              />
              <SummaryRow
                label="Estimated Workload"
                value={`~${estimatedWorkload} minutes`}
                valueClassName="font-semibold text-primary"
              />
            </dl>
          </Card>
        </div>

        <p
          role="note"
          className="text-xs leading-4 text-ink-muted"
        >
          Demo configuration only: saving stores these settings in this browser.
          No model training job is started from this screen.
        </p>
      </div>

    </main>
  );
}

function SummaryRow({
  label,
  value,
  valueClassName = "",
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="shrink-0 text-ink-muted">{label}</dt>
      <dd className={`text-right text-ink ${valueClassName}`}>{value}</dd>
    </div>
  );
}
