import { models, recommendedModelIds } from "../models";
import HyperparameterOptimizationForm from "./HyperparameterOptimizationForm";

interface HyperparameterOptimizationPageProps {
  searchParams: Promise<{
    models?: string | string[];
    experiment?: string;
  }>;
}

export default async function HyperparameterOptimizationPage({
  searchParams,
}: HyperparameterOptimizationPageProps) {
  const { models: requestedModels, experiment } = await searchParams;
  const requestedIds =
    typeof requestedModels === "string"
      ? requestedModels.split(",")
      : (requestedModels ?? []);
  const selectedModelIds = models
    .filter((model) => requestedIds.includes(model.id))
    .map((model) => model.id);

  return (
    <HyperparameterOptimizationForm
      selectedModelIds={
        selectedModelIds.length > 0 ? selectedModelIds : recommendedModelIds
      }
      experimentName={experiment || "EXP-005 — IHD Conventional ML Benchmark"}
    />
  );
}
