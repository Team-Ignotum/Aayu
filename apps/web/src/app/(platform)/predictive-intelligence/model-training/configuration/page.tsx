import { models, recommendedModelIds } from "../models";
import TrainingConfigurationForm from "./TrainingConfigurationForm";

interface TrainingConfigurationPageProps {
  searchParams: Promise<{
    models?: string | string[];
  }>;
}

export default async function TrainingConfigurationPage({
  searchParams,
}: TrainingConfigurationPageProps) {
  const { models: requestedModels } = await searchParams;
  const requestedIds =
    typeof requestedModels === "string"
      ? requestedModels.split(",")
      : (requestedModels ?? []);
  const selectedModelIds = models
    .filter((model) => requestedIds.includes(model.id))
    .map((model) => model.id);

  return (
    <TrainingConfigurationForm
      selectedModelIds={
        selectedModelIds.length > 0 ? selectedModelIds : recommendedModelIds
      }
    />
  );
}
