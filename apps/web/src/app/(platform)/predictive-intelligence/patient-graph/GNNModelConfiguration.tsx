"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { GNNModelConfigurationBreadcrumbs } from "@/components/breadcrumbs/predictive-intelligence/patient-graph/GNNModelConfigurationBreadcrumbs";
import { demoPatientGraphSummary } from "@/lib/patient-graph-demo-data";
import { saveGnnConfigurationDemoDraft } from "@/lib/patient-graph-gnn-configuration-store";
import type { GnnTrainingConfiguration } from "@/types/patient-graph-workflow";
import { GNNConfigurationForm } from "./GNNConfigurationForm";

export function GNNModelConfiguration() {
  const router = useRouter();
  const [storageError, setStorageError] = useState("");

  const handleSubmit = (configuration: GnnTrainingConfiguration) => {
    try {
      saveGnnConfigurationDemoDraft({
        configuration,
        graphName: demoPatientGraphSummary.name,
        graphVersion: demoPatientGraphSummary.version,
        isDemonstration: true,
      });
      router.push(
        "/predictive-intelligence/patient-graph/generate/analysis/configure/training",
      );
    } catch {
      setStorageError(
        "The demo configuration could not be saved in this browser session. Allow session storage and try again.",
      );
    }
  };

  return (
    <main className="min-h-[calc(100dvh-3rem)] bg-main-bg p-4 md:p-5">
      <div className="mx-auto max-w-[1440px] space-y-4">
        <GNNModelConfigurationBreadcrumbs />
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-ink md:text-[28px]">
            GNN Model Configuration
          </h1>
          <p className="text-sm text-ink-secondary">
            Configure a demonstration model for {demoPatientGraphSummary.name} (
            {demoPatientGraphSummary.version}).
          </p>
        </header>
        {storageError && (
          <p role="alert" className="rounded-md border border-error/20 bg-error-soft p-3 text-xs text-on-error-soft">
            {storageError}
          </p>
        )}
        <GNNConfigurationForm onSubmitConfiguration={handleSubmit} />
      </div>
    </main>
  );
}
