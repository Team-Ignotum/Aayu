import Link from "next/link";
import { ArrowRight, Check, Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  demoTrainingCheckpoints,
  demoTrainingLogs,
  demoTrainingRunSummary,
} from "@/lib/patient-graph-demo-data";

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 3,
});

export function GNNTrainingRunPanels() {
  const checkpoint = demoTrainingCheckpoints;

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card className="gap-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-ink">Checkpoint Management</h2>
          <Badge variant="warning">Demo references · no files stored</Badge>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <CheckpointValue
            label="Latest Checkpoint"
            value={checkpoint.latestCheckpoint}
          />
          <CheckpointValue
            label="Best Checkpoint"
            value={checkpoint.bestCheckpoint}
          />
          <CheckpointValue label="Best Epoch" value={String(checkpoint.bestEpoch)} />
          <CheckpointValue
            label="Best Validation Recall"
            value={numberFormat.format(checkpoint.bestValidationMetric)}
          />
        </div>
        <p className="flex items-start gap-2 rounded-md border border-info/20 bg-info-soft p-3 text-xs leading-4 text-on-info-soft">
          <Clock3 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          Checkpoint identifiers and metrics are illustrative labels only. No
          model checkpoint or artifact is available for download.
        </p>
        <details className="group rounded-md border border-border-subtle">
          <summary className="cursor-pointer list-none p-3 text-xs font-medium text-ink">
            View training logs ({demoTrainingLogs.length} demo events)
          </summary>
          <ol className="max-h-64 space-y-2 overflow-auto border-t border-border-subtle p-3">
            {demoTrainingLogs.map((entry) => (
              <li
                key={`${entry.timestamp}-${entry.message}`}
                className="grid gap-1 text-xs sm:grid-cols-[75px_64px_1fr]"
              >
                <time className="font-mono text-ink-muted">
                  {entry.timestamp}
                </time>
                <span
                  className={
                    entry.level === "warning"
                      ? "text-warning"
                      : entry.level === "error"
                        ? "text-error"
                        : "text-info"
                  }
                >
                  {entry.level.toUpperCase()}
                </span>
                <span className="text-ink-secondary">{entry.message}</span>
              </li>
            ))}
          </ol>
        </details>
      </Card>

      <Card className="gap-4 border-success/20 bg-success-soft p-4 text-on-success-soft">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold">Training Completion · Demo</h2>
          <Badge variant="success">
            <Check aria-hidden="true" />
            Completed (simulated)
          </Badge>
        </div>
        <p className="text-xs leading-5">
          This completed state is a frontend demonstration. No GNN training
          occurred and no artifact is ready to register or persist.
        </p>
        <dl className="grid gap-3 border-t border-success/20 pt-3 sm:grid-cols-2">
          <CompletionValue label="Best Epoch" value={String(checkpoint.bestEpoch)} />
          <CompletionValue
            label="Best Checkpoint"
            value={checkpoint.bestCheckpoint}
          />
          <CompletionValue
            label="Epochs Completed"
            value={`${demoTrainingRunSummary.completedEpochs} demo epochs`}
          />
          <CompletionValue
            label="Training Duration"
            value={demoTrainingRunSummary.duration}
          />
          <CompletionValue label="Artifact Readiness" value="Not created" />
          <CompletionValue
            label="Best Validation Metric"
            value={`${numberFormat.format(checkpoint.bestValidationMetric)} recall`}
          />
        </dl>
        <Button
          asChild
          className="w-full bg-module-graph text-white hover:bg-module-graph/90"
        >
          <Link href="/predictive-intelligence/patient-graph/generate/analysis/configure/training/register">
            Register Trained Model (Demo)
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </Card>
    </div>
  );
}

function CheckpointValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 space-y-1 rounded-md border border-border-subtle bg-surface p-3">
      <p className="text-xs text-ink-muted">{label}</p>
      <p className="break-all font-mono text-xs font-medium text-ink">{value}</p>
    </div>
  );
}

function CompletionValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <dt className="text-xs">{label}</dt>
      <dd className="text-xs font-semibold">{value}</dd>
    </div>
  );
}
