import { models, recommendedModelIds } from "../models";
import TrainingMonitor from "./TrainingMonitor";

interface TrainingMonitorPageProps {
  searchParams: Promise<{
    models?: string | string[];
    experiment?: string;
    trials?: string;
    strategy?: string;
  }>;
}

export default async function TrainingMonitorPage({
  searchParams,
}: TrainingMonitorPageProps) {
  const { models: requestedModels, experiment, trials, strategy } =
    await searchParams;
  const requestedIds =
    typeof requestedModels === "string"
      ? requestedModels.split(",")
      : (requestedModels ?? []);
  const selectedModelIds = models
    .filter((model) => requestedIds.includes(model.id))
    .map((model) => model.id);
  const requestedTrialCount = Number(trials);
  const trialCount =
    Number.isSafeInteger(requestedTrialCount) && requestedTrialCount > 0
      ? Math.min(requestedTrialCount, 200)
      : 20;

  return (
    <TrainingMonitor
      selectedModelIds={
        selectedModelIds.length > 0 ? selectedModelIds : recommendedModelIds
      }
      experimentName={experiment || "EXP-005 — IHD Conventional ML Benchmark"}
      trialCount={trialCount}
      strategy={strategy || "Randomized Search"}
    />
  );
}
