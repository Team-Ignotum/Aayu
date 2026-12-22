"use client";

import { useState } from "react";
import { ChevronDown, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  demoGenerationLogs,
  demoGraphVersions,
} from "@/lib/patient-graph-demo-data";
import type {
  GraphGenerationStatus,
  GraphVersionSummary,
} from "@/types/patient-graph-workflow";

const statuses: GraphGenerationStatus[] = [
  "pending",
  "queued",
  "running",
  "completed",
  "failed",
  "cancelled",
];

const stageByStatus: Record<GraphGenerationStatus, string> = {
  pending: "Awaiting queue assignment",
  queued: "Waiting for a worker",
  running: "Processing demonstration pipeline",
  completed: "Demo pipeline complete",
  failed: "Demo job stopped with an error",
  cancelled: "Demo job cancelled",
};

const statusVariant: Record<
  GraphGenerationStatus,
  "secondary" | "info" | "graph" | "success" | "error" | "warning"
> = {
  pending: "secondary",
  queued: "info",
  running: "graph",
  completed: "success",
  failed: "error",
  cancelled: "warning",
};

interface GraphGenerationJobPanelProps {
  status: GraphGenerationStatus;
  onStatusChange: (status: GraphGenerationStatus) => void;
  versions?: GraphVersionSummary[];
}

export function GraphGenerationJobPanel({
  status,
  onStatusChange,
  versions = demoGraphVersions,
}: GraphGenerationJobPanelProps) {
  const [regenerateOpen, setRegenerateOpen] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState(
    versions[0]?.version ?? "",
  );
  const progress =
    status === "running"
      ? 56
      : status === "completed"
        ? 100
        : status === "failed"
          ? 42
          : status === "cancelled"
            ? 28
            : 0;
  const selectedVersionInfo = versions.find(
    (version) => version.version === selectedVersion,
  );

  const confirmRegeneration = () => {
    onStatusChange("pending");
    setRegenerateOpen(false);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <CardTitle>Generation Job Details</CardTitle>
              <p className="text-xs text-ink-muted">
                Job state selector is a frontend demonstration; it does not
                start or cancel a backend job.
              </p>
            </div>
            <Badge variant="info">Demo job controls</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <JobValue label="Current Stage" value={stageByStatus[status]} />
            <JobValue label="Job Created" value="2026-03-16 10:42:01 UTC" />
            <JobValue
              label="Last Updated"
              value={`2026-03-16 10:42:${status === "completed" ? "08" : "05"} UTC`}
            />
            <div className="space-y-2">
              <label
                htmlFor="demo-generation-status"
                className="text-xs text-ink-muted"
              >
                Job Status (demo)
              </label>
              <Select
                value={status}
                onValueChange={(value) => {
                  const selectedStatus = statuses.find(
                    (candidate) => candidate === value,
                  );
                  if (selectedStatus) onStatusChange(selectedStatus);
                }}
              >
                <SelectTrigger
                  id="demo-generation-status"
                  className="h-8 w-full"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item[0].toUpperCase() + item.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Badge variant={statusVariant[status]}>
                {status[0].toUpperCase() + status.slice(1)} · Demo
              </Badge>
              <span className="text-xs text-ink-secondary">
                Processing stage: {stageByStatus[status]}
              </span>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => setRegenerateOpen(true)}
            >
              <RefreshCw aria-hidden="true" />
              Regenerate Demo Version
            </Button>
          </div>
          <div
            role="progressbar"
            aria-label="Demonstration job progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="h-2 overflow-hidden rounded-full bg-module-graph-soft"
          >
            <div
              className="h-full rounded-full bg-module-graph transition-[width]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {status === "failed" && (
            <p
              role="alert"
              className="rounded-md border border-error/20 bg-error-soft p-3 text-xs text-on-error-soft"
            >
              Demo error: graph generation service is not connected. No graph
              was created.
            </p>
          )}
          {status === "running" && (
            <p className="rounded-md border border-warning/20 bg-warning-soft p-3 text-xs text-on-warning-soft">
              Demo warning: displayed progress is illustrative and does not
              reflect background processing.
            </p>
          )}
          {(status === "completed" || status === "cancelled") && (
            <p className="rounded-md border border-info/20 bg-info-soft p-3 text-xs text-on-info-soft">
              {status === "completed"
                ? "This completed state represents a saved UI demonstration only."
                : "This cancelled state is simulated; no backend request was sent."}
            </p>
          )}

          <details className="group rounded-md border border-border-subtle">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 p-3 text-xs font-medium text-ink">
              Expand execution logs
              <ChevronDown
                aria-hidden="true"
                className="size-4 transition-transform group-open:rotate-180"
              />
            </summary>
            <ul className="space-y-2 border-t border-border-subtle p-3">
              {demoGenerationLogs.map((entry) => (
                <li
                  key={`${entry.timestamp}-${entry.message}`}
                  className="grid gap-1 text-xs sm:grid-cols-[170px_64px_1fr]"
                >
                  <time className="font-mono text-ink-muted">
                    {entry.timestamp}
                  </time>
                  <span
                    className={
                      entry.level === "error"
                        ? "text-error"
                        : entry.level === "warning"
                          ? "text-warning"
                          : "text-info"
                    }
                  >
                    {entry.level.toUpperCase()}
                  </span>
                  <span className="text-ink-secondary">{entry.message}</span>
                </li>
              ))}
            </ul>
          </details>

          <div className="space-y-3 border-t border-border-subtle pt-4">
            <div>
              <h3 className="text-sm font-semibold text-ink">
                Previous Graph Versions
              </h3>
              <p className="mt-1 text-xs text-ink-muted">
                Demonstration version history; no graph files are stored.
              </p>
            </div>
            <div className="grid gap-2 md:grid-cols-3">
              {versions.map((version) => (
                <button
                  key={version.version}
                  type="button"
                  aria-pressed={selectedVersion === version.version}
                  onClick={() => setSelectedVersion(version.version)}
                  className={`rounded-md border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                    selectedVersion === version.version
                      ? "border-module-graph bg-module-graph-soft"
                      : "border-border-subtle bg-surface-secondary"
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-ink">
                      {version.version}
                    </span>
                    <Badge
                      variant={
                        version.status === "current" ? "graph" : "secondary"
                      }
                    >
                      {version.status}
                    </Badge>
                  </span>
                  <span className="mt-2 block text-[11px] text-ink-secondary">
                    {version.configuration}
                  </span>
                  <time className="mt-1 block text-[10px] text-ink-muted">
                    {version.createdAt}
                  </time>
                </button>
              ))}
            </div>
            {selectedVersionInfo && (
              <p className="text-xs text-ink-muted">
                Selected version: {selectedVersionInfo.version}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={regenerateOpen} onOpenChange={setRegenerateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Regenerate demo graph version?</DialogTitle>
            <DialogDescription>
              This only resets the demonstration job state to Pending. No graph
              generation or persistence service will be called.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setRegenerateOpen(false)}
            >
              Keep Current Version
            </Button>
            <Button
              type="button"
              className="bg-module-graph text-white"
              onClick={confirmRegeneration}
            >
              Confirm Demo Reset
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function JobValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1 rounded-md border border-border-subtle bg-surface-secondary p-3">
      <p className="text-xs text-ink-muted">{label}</p>
      <p className="text-xs font-medium text-ink">{value}</p>
    </div>
  );
}
