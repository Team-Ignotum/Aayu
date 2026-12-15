"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LoaderCircle } from "lucide-react";

import { TrainedModelRegistrationBreadcrumbs } from "@/components/breadcrumbs/predictive-intelligence/patient-graph/TrainedModelRegistrationBreadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  demoModelRegistrationIdentity,
  demoPreparedDataset,
  demoTrainingCheckpoints,
  demoTrainingRunSummary,
} from "@/lib/patient-graph-demo-data";
import { usePatientGraphGnnConfiguration } from "@/hooks/usePatientGraphGnnConfiguration";
import type { GnnArchitectureParameters } from "@/types/patient-graph-workflow";

const trainingMonitorHref =
  "/predictive-intelligence/patient-graph/generate/analysis/configure/training";

export function TrainedModelRegistration() {
  const savedConfiguration = usePatientGraphGnnConfiguration();
  const [modelName, setModelName] = useState(
    demoModelRegistrationIdentity.modelName,
  );
  const [version, setVersion] = useState(demoModelRegistrationIdentity.version);
  const [description, setDescription] = useState("");
  const [validationError, setValidationError] = useState("");
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [demoOutcome, setDemoOutcome] = useState<"success" | "failure">("success");
  const [registrationState, setRegistrationState] = useState<
    "idle" | "loading" | "success" | "failure"
  >("idle");

  const modelIdentifier = useMemo(() => {
    const slug = modelName
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 32);
    const versionSlug = version.trim().replace(/[^A-Za-z0-9.-]+/g, "-");
    return `MODEL-DEMO-${slug || "UNNAMED"}-V${versionSlug || "1"}`;
  }, [modelName, version]);

  const configuration = savedConfiguration?.configuration;
  const architecture = configuration?.architecture.toUpperCase() ?? "Not provided";
  const trainingConfiguration = configuration
    ? `${describeArchitecture(configuration.architectureParameters)} · ${configuration.common.epochs} epochs · LR ${configuration.common.learningRate} · dropout ${configuration.common.dropout} · ${configuration.common.optimizer} · ${configuration.common.optimizationMetric} · seed ${configuration.common.randomSeed}`
    : "No model configuration found in this browser session.";

  const requestConfirmation = () => {
    if (!modelName.trim()) {
      setValidationError("Enter a model name before continuing.");
      return;
    }
    if (!version.trim()) {
      setValidationError("Enter a model version before continuing.");
      return;
    }
    setValidationError("");
    setRegistrationOpen(true);
  };

  const confirmRegistration = async () => {
    setRegistrationState("loading");
    setRegistrationOpen(false);
    await new Promise<void>((resolve) => window.setTimeout(resolve, 650));
    setRegistrationState(demoOutcome);
  };

  return (
    <main className="min-h-[calc(100dvh-3rem)] bg-main-bg p-4 md:p-5">
      <div className="mx-auto max-w-[1280px] space-y-4">
        <TrainedModelRegistrationBreadcrumbs />
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight text-ink md:text-[28px]">
              Trained Model Registration
            </h1>
            <p className="text-sm text-ink-secondary">
              Review a simulated training summary and registration metadata.
            </p>
          </div>
          <Badge variant="warning">Frontend demonstration only</Badge>
        </header>

        <p role="note" className="rounded-md border border-info/20 bg-info-soft p-3 text-xs leading-5 text-on-info-soft">
          No trained model or artifact exists in this prototype. Saving below
          changes only this screen&apos;s frontend state; no model registry,
          database, or storage service is called.
        </p>

        {registrationState === "loading" && (
          <p role="status" className="flex items-center gap-2 rounded-md border border-info/20 bg-info-soft p-3 text-xs text-on-info-soft">
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            Simulating model registration…
          </p>
        )}
        {registrationState === "success" && (
          <p role="status" className="rounded-md border border-success/20 bg-success-soft p-3 text-xs text-on-success-soft">
            Demo registration state created for {modelIdentifier}. No model
            artifacts were saved.
          </p>
        )}
        {registrationState === "failure" && (
          <p role="alert" className="rounded-md border border-error/20 bg-error-soft p-3 text-xs text-on-error-soft">
            Simulated registration failure. No registry request or data write
            occurred; change the demo outcome and retry if needed.
          </p>
        )}

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="space-y-4">
            <Card className="gap-4 p-4 md:p-5">
              <h2 className="text-sm font-semibold text-ink">Model Identity</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="model-name">Model Name</Label>
                  <Input
                    id="model-name"
                    value={modelName}
                    onChange={(event) => {
                      setModelName(event.target.value);
                      setRegistrationState("idle");
                    }}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="model-version">Version</Label>
                  <Input
                    id="model-version"
                    value={version}
                    onChange={(event) => {
                      setVersion(event.target.value);
                      setRegistrationState("idle");
                    }}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="model-identifier">Automatically Generated Model Identifier</Label>
                <Input id="model-identifier" value={modelIdentifier} readOnly />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="model-description">Description</Label>
                <textarea
                  id="model-description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={3}
                  className="w-full rounded-md border border-border-subtle bg-surface px-3 py-2 text-sm text-ink outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  placeholder="Optional notes about this demonstration model"
                />
              </div>
            </Card>

            <Card className="gap-4 p-4 md:p-5">
              <h2 className="text-sm font-semibold text-ink">Training Summary</h2>
              <dl className="grid gap-3 sm:grid-cols-2">
                <SummaryValue
                  label="Experiment ID"
                  value={demoModelRegistrationIdentity.experimentId}
                />
                <SummaryValue label="GNN Architecture" value={architecture} />
                <SummaryValue
                  label="Training Configuration"
                  value={trainingConfiguration}
                />
                <SummaryValue
                  label="Learning Strategy"
                  value={configuration?.learningStrategy ?? "Not provided"}
                />
                <SummaryValue
                  label="Associated Graph"
                  value={savedConfiguration?.graphName ?? "Not provided"}
                />
                <SummaryValue
                  label="Graph Version"
                  value={savedConfiguration?.graphVersion ?? "Not provided"}
                />
                <SummaryValue
                  label="Dataset Version"
                  value={`${demoPreparedDataset.name} · ${demoPreparedDataset.version} (demo)`}
                />
                <SummaryValue
                  label="Best Checkpoint"
                  value={`${demoTrainingCheckpoints.bestCheckpoint} · epoch ${demoTrainingCheckpoints.bestEpoch} (demo reference only)`}
                />
                <SummaryValue
                  label="Completed Epochs / Duration"
                  value={`${demoTrainingRunSummary.completedEpochs} epochs · ${demoTrainingRunSummary.duration}`}
                />
              </dl>
            </Card>

            <Card className="gap-4 p-4 md:p-5">
              <div>
                <h2 className="text-sm font-semibold text-ink">Artifact Summary</h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Metadata checklist only; artifacts are not generated or attached.
                </p>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2">
                {[
                  "Model weights",
                  "Architecture configuration",
                  "Feature schema",
                  "Preprocessing metadata",
                  "Graph configuration reference",
                  "Training metadata",
                  "Reference graph metadata",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-2 rounded-md border border-border-subtle bg-surface-secondary p-2.5 text-xs"
                  >
                    <span className="text-ink">{item}</span>
                    <Badge variant="secondary">Not attached</Badge>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="gap-4 p-4 md:p-5">
              <h2 className="text-sm font-semibold text-ink">Storage Summary</h2>
              <SummaryValue
                label="Application-Managed Storage"
                value="Not connected in this frontend prototype"
              />
              <SummaryValue
                label="Configured Object Storage"
                value="No storage integration is available to verify"
              />
              <p className="text-xs leading-4 text-ink-muted">
                This screen does not upload, persist, or claim to store model
                weights or checkpoints.
              </p>
            </Card>

            <Card className="gap-4 p-4 md:p-5">
              <h2 className="text-sm font-semibold text-ink">
                Registration Actions
              </h2>
              <div className="space-y-1.5">
                <Label htmlFor="demo-registration-outcome">
                  Simulated Registration Outcome
                </Label>
                <select
                  id="demo-registration-outcome"
                  value={demoOutcome}
                  onChange={(event) => {
                    if (event.target.value === "success" || event.target.value === "failure") {
                      setDemoOutcome(event.target.value);
                    }
                  }}
                  className="h-9 w-full rounded-md border border-border-subtle bg-surface px-3 text-sm text-ink"
                >
                  <option value="success">Success state</option>
                  <option value="failure">Failure state</option>
                </select>
                <p className="text-xs text-ink-muted">
                  This selector only previews the UI state; it does not cause a
                  real registration.
                </p>
              </div>
              {validationError && (
                <p role="alert" className="text-xs text-error">
                  {validationError}
                </p>
              )}
              <Button
                type="button"
                onClick={requestConfirmation}
                disabled={registrationState === "loading"}
                className="w-full bg-module-graph text-white"
              >
                Save &amp; Register Model (Demo)
              </Button>
              <Button asChild type="button" variant="outline" className="w-full">
                <Link href={trainingMonitorHref}>Back to Training Monitor</Link>
              </Button>
              <Button asChild type="button" variant="ghost" className="w-full">
                <Link href={trainingMonitorHref}>Cancel</Link>
              </Button>
            </Card>
          </div>
        </div>
      </div>

      <Dialog open={registrationOpen} onOpenChange={setRegistrationOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm demo registration</DialogTitle>
            <DialogDescription>
              This previews the {demoOutcome} state for {modelIdentifier}. No
              backend, registry, or artifact storage will be contacted.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setRegistrationOpen(false)}
            >
              Review Details
            </Button>
            <Button
              type="button"
              onClick={confirmRegistration}
              className="bg-module-graph text-white"
            >
              Confirm Demo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}

function SummaryValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 space-y-1">
      <dt className="text-xs text-ink-muted">{label}</dt>
      <dd className="break-words text-xs font-medium text-ink">{value}</dd>
    </div>
  );
}

function describeArchitecture(
  parameters: GnnArchitectureParameters,
) {
  if (parameters.architecture === "gcn") {
    return `${parameters.convolutionLayers} convolution layers · ${parameters.hiddenDimensions} hidden dimensions · ${parameters.normalization} normalization`;
  }
  if (parameters.architecture === "gat") {
    return `${parameters.attentionHeads} attention heads · ${parameters.headAggregation} aggregation · ${parameters.attentionDropout} attention dropout`;
  }
  return `${parameters.aggregation} aggregation · ${parameters.firstHopSamples}/${parameters.secondHopSamples} hop samples`;
}
