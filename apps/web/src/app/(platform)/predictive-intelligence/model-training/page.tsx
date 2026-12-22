"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { models, recommendedModelIds } from "./models";

export default function ModelTrainingPage() {
  const router = useRouter();
  const [selectedModels, setSelectedModels] = useState<string[]>(
    recommendedModelIds,
  );

  function toggleModel(modelId: string, checked: boolean) {
    setSelectedModels((current) =>
      checked
        ? [...current, modelId]
        : current.filter((selectedId) => selectedId !== modelId),
    );
  }

  return (
    <main className="min-h-[calc(100dvh-48px)] bg-main-bg">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 p-4 sm:p-6 lg:p-8">
        <header>
          <h1 className="text-[28px] leading-8.5 font-semibold text-ink">
            Conventional Model Selection
          </h1>
          <p className="mt-1 max-w-3xl text-sm leading-5 text-ink-secondary">
            Select one or more algorithms to train and compare on your prepared
            IHD dataset. Performance varies by cohort.
          </p>
        </header>

        <section
          aria-label="Model selection controls"
          className="flex flex-col gap-3"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p aria-live="polite" className="text-xs font-medium text-primary">
              {selectedModels.length}{" "}
              {selectedModels.length === 1 ? "model" : "models"} selected
            </p>
            <Button
              type="button"
              onClick={() =>
                router.push(
                  `/predictive-intelligence/model-training/configuration?models=${encodeURIComponent(selectedModels.join(","))}`,
                )
              }
              disabled={selectedModels.length === 0}
            >
              Configure Training
            </Button>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSelectedModels([...recommendedModelIds])}
              >
                Select Recommended ({recommendedModelIds.length})
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSelectedModels(models.map((model) => model.id))}
              >
                Select All ({models.length})
              </Button>
            </div>
            <p className="flex items-center gap-1.5 text-xs leading-4 text-ink-muted sm:ml-auto">
              <Info size={14} className="shrink-0" aria-hidden="true" />
              All algorithms use the same 5-fold training split for fair
              comparison.
            </p>
          </div>
        </section>

        <section
          aria-label="Available conventional machine learning algorithms"
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {models.map((model) => {
            const isSelected = selectedModels.includes(model.id);
            const ModelIcon = model.icon;

            return (
              <label key={model.id} className="block h-full cursor-pointer">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={isSelected}
                  onChange={(event) =>
                    toggleModel(model.id, event.currentTarget.checked)
                  }
                  aria-label={`Select ${model.name}`}
                />
                <Card
                  className={`relative h-full min-h-40 gap-3 p-4 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2 ${
                    isSelected
                      ? "border-primary ring-1 ring-primary/15"
                      : "hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-md ${
                        isSelected
                          ? "bg-primary-soft text-primary"
                          : "bg-surface-secondary text-ink-muted"
                      }`}
                    >
                      <ModelIcon size={16} aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className={`ml-auto flex size-4 shrink-0 items-center justify-center rounded border ${
                        isSelected
                          ? "border-primary bg-primary text-on-primary"
                          : "border-border-subtle bg-surface"
                      }`}
                    >
                      {isSelected && <Check size={12} strokeWidth={3} />}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-1">
                    <h2 className="text-sm font-semibold leading-5 text-ink">
                      {model.name}
                    </h2>
                    <p className="text-xs leading-4 text-ink-secondary">
                      {model.description}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span
                      className={`rounded-full px-2 py-1 text-[11px] font-medium leading-4 ${model.complexityClass}`}
                    >
                      {model.complexity}
                    </span>
                    <span
                      className={`text-[11px] font-medium ${
                        model.recommended
                          ? "text-primary"
                          : "text-ink-muted"
                      }`}
                    >
                      {model.recommendation}
                    </span>
                  </div>
                </Card>
              </label>
            );
          })}
        </section>
      </div>
    </main>
  );
}
