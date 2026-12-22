import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { demoPreparedDataset } from "@/lib/patient-graph-demo-data";

interface PreparedDatasetPanelProps {
  selectedFeatures: string[];
  onSelectedFeaturesChange: (features: string[]) => void;
}

export function PreparedDatasetPanel({
  selectedFeatures,
  onSelectedFeaturesChange,
}: PreparedDatasetPanelProps) {
  const excludedColumns = new Set([
    demoPreparedDataset.targetColumn,
    ...demoPreparedDataset.identifierColumns,
  ]);
  const toggleFeature = (featureName: string) => {
    if (excludedColumns.has(featureName)) return;
    onSelectedFeaturesChange(
      selectedFeatures.includes(featureName)
        ? selectedFeatures.filter((feature) => feature !== featureName)
        : [...selectedFeatures, featureName],
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>Prepared Dataset Information</CardTitle>
          <Badge variant="info">Synthetic demo data</Badge>
        </div>
        <p className="text-xs text-ink-muted">
          Graph construction consumes a prepared dataset; data preparation
          remains in the Data Preparation module.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <DatasetValue label="Dataset" value={demoPreparedDataset.name} />
          <DatasetValue label="Version" value={demoPreparedDataset.version} />
          <DatasetValue
            label="Patient Records"
            value={demoPreparedDataset.recordCount.toLocaleString()}
          />
          <DatasetValue
            label="Reported Missing Predictor Values"
            value={demoPreparedDataset.missingValueCount.toLocaleString()}
          />
          <DatasetValue
            label="Target Column"
            value={demoPreparedDataset.targetColumn}
          />
          <DatasetValue
            label="Identifier Columns (Excluded)"
            value={demoPreparedDataset.identifierColumns.join(", ")}
          />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-ink">
                Available Predictor Features
              </h2>
              <p className="text-xs text-ink-muted">
                {selectedFeatures.length} of {demoPreparedDataset.predictorFeatures.length} selected
              </p>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {demoPreparedDataset.predictorFeatures.map((feature) => (
                <li
                  key={feature.name}
                  className="rounded-md border border-border-subtle bg-surface-secondary px-3 py-2 text-xs"
                >
                  <label className="flex cursor-pointer items-start gap-2">
                    <input
                      type="checkbox"
                      checked={selectedFeatures.includes(feature.name)}
                      disabled={excludedColumns.has(feature.name)}
                      onChange={() => toggleFeature(feature.name)}
                      className="mt-0.5 size-4 accent-module-graph"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-ink">{feature.name}</span>
                        <Badge variant="secondary">{feature.dataType}</Badge>
                      </span>
                      <span className="mt-1 block text-[11px] text-ink-muted">
                        {feature.missingValueCount} missing values · demo metadata
                      </span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-ink">
              Preprocessing History
            </h2>
            <ol className="space-y-2">
              {demoPreparedDataset.preprocessingHistory.map((entry, index) => (
                <li
                  key={entry}
                  className="flex items-start gap-2 text-xs leading-4 text-ink-secondary"
                >
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-info-soft text-[10px] font-medium text-on-info-soft">
                    {index + 1}
                  </span>
                  {entry}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <p className="rounded-md border border-info/20 bg-info-soft p-3 text-xs leading-4 text-on-info-soft">
          This prepared dataset and its processing history are synthetic UI
          fixtures. Target labels and identifiers are not selectable; no patient
          rows or preprocessing operations are connected.
        </p>
      </CardContent>
    </Card>
  );
}

function DatasetValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 space-y-1 rounded-md border border-border-subtle bg-surface-secondary p-3">
      <p className="text-xs text-ink-muted">{label}</p>
      <p className="break-words text-sm font-medium text-ink">{value}</p>
    </div>
  );
}
