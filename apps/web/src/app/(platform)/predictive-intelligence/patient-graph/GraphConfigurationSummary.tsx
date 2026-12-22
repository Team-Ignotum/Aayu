import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { demoPreparedDataset } from "@/lib/patient-graph-demo-data";
import type {
  GraphConstructionMethod,
  GraphLearningSettingsDraft,
} from "@/types/patient-graph-workflow";

interface GraphConfigurationSummaryProps {
  configurationName: string;
  selectedFeatures: string[];
  similarityDisplayLabel: string;
  constructionLabel: string;
  constructionMethod: GraphConstructionMethod;
  neighbourInput: string;
  edgeWeightingLabel: string;
  directedness: string;
  symmetrization: string;
  selfLoops: boolean;
  learning: GraphLearningSettingsDraft;
}

export function GraphConfigurationSummary({
  configurationName,
  selectedFeatures,
  similarityDisplayLabel,
  constructionLabel,
  constructionMethod,
  neighbourInput,
  edgeWeightingLabel,
  directedness,
  symmetrization,
  selfLoops,
  learning,
}: GraphConfigurationSummaryProps) {
  const nodeFormatter = new Intl.NumberFormat("en-US");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Graph Configuration Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid gap-3 text-xs sm:grid-cols-2 xl:grid-cols-3">
          <SummaryItem label="Configuration Name" value={configurationName || "—"} />
          <SummaryItem
            label="Prepared Dataset"
            value={`${demoPreparedDataset.name} (${demoPreparedDataset.version})`}
          />
          <SummaryItem
            label="Patient Records"
            value={nodeFormatter.format(demoPreparedDataset.recordCount)}
          />
          <SummaryItem
            label="Selected Predictor Features"
            value={demoPreparedDataset.predictorFeatures
              .filter((feature) => selectedFeatures.includes(feature.name))
              .map((feature) => feature.name)
              .join(", ") || "None selected"}
          />
          <SummaryItem
            label="Target Column"
            value={demoPreparedDataset.targetColumn}
          />
          <SummaryItem
            label="Similarity & Construction"
            value={`${similarityDisplayLabel}; ${constructionLabel}; k = ${constructionMethod === "threshold" ? "N/A" : neighbourInput || "—"}`}
          />
          <SummaryItem
            label="Edge Configuration"
            value={`${edgeWeightingLabel}; ${directedness}; ${constructionMethod === "threshold" ? "symmetrization N/A" : `${constructionMethod === "mutual-knn" ? "mutual" : symmetrization} symmetrization`}; self-loops ${selfLoops ? "on" : "off"}`}
          />
          <SummaryItem
            label="Learning Strategy"
            value={`${learning.strategy}; train ${learning.splits.train}% / validation ${learning.splits.validation}% / test ${learning.splits.test}%`}
          />
          <SummaryItem label="Random Seed" value={learning.randomSeed || "—"} />
          <SummaryItem
            label="Preprocessing History"
            value={demoPreparedDataset.preprocessingHistory.join("; ")}
          />
        </dl>
        <p className="mt-4 border-t border-border-subtle pt-3 text-xs text-ink-muted">
          This summary uses synthetic demo metadata and is not submitted to a
          graph service.
        </p>
      </CardContent>
    </Card>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 space-y-1">
      <dt className="text-ink-muted">{label}</dt>
      <dd className="break-words font-medium text-ink">{value}</dd>
    </div>
  );
}
