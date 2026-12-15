"use client";

import { Activity, Network } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { ExplorerNode } from "@/lib/patient-graph-explorer-demo-data";

interface PatientGraphExplorerDetailsProps {
  selectedPatient: ExplorerNode;
  selectedNeighbours: { patient: ExplorerNode; similarity: number }[];
  onSelectPatient: (patient: ExplorerNode) => void;
}

export function PatientGraphExplorerDetails({
  selectedPatient,
  selectedNeighbours,
  onSelectPatient,
}: PatientGraphExplorerDetailsProps) {
  const comparisonPatient = selectedNeighbours[0]?.patient;
  const features = [
    { label: "Age", selected: `${selectedPatient.age} yrs`, comparison: comparisonPatient ? `${comparisonPatient.age} yrs` : "—" },
    { label: "Irregular Heartbeat", selected: selectedPatient.heartbeat, comparison: comparisonPatient?.heartbeat ?? "—" },
    { label: "Fatigue", selected: selectedPatient.fatigue, comparison: comparisonPatient?.fatigue ?? "—" },
    { label: "Exercise", selected: selectedPatient.exercise, comparison: comparisonPatient?.exercise ?? "—" },
  ];

  return (
    <Card className="gap-4 p-4">
      <div className="space-y-2">
        <Badge variant="graph">Selected Patient Node</Badge>
        <h2 className="font-mono text-lg font-semibold text-ink">
          {selectedPatient.id}
        </h2>
        <p className="text-xs text-ink-muted">
          Anonymized synthetic demonstration profile
        </p>
        <p className="text-xs text-ink-secondary">
          {selectedNeighbours.length} connected neighbours · degree{" "}
          {selectedNeighbours.length}
        </p>
      </div>

      <dl className="space-y-3 border-y border-border-subtle py-4 text-xs">
        {features.map((feature) => (
          <div
            key={feature.label}
            className="flex items-center justify-between gap-3"
          >
            <dt className="text-ink-secondary">{feature.label}</dt>
            <dd className="font-medium text-ink">{feature.selected}</dd>
          </div>
        ))}
      </dl>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Activity className="size-4 text-ink-secondary" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-ink">
            Top Similar Neighbours
          </h3>
        </div>
        {selectedNeighbours.length > 0 ? (
          <ul className="space-y-2">
            {selectedNeighbours.slice(0, 3).map((entry) => (
              <li key={entry.patient.id}>
                <button
                  type="button"
                  onClick={() => onSelectPatient(entry.patient)}
                  className="flex w-full items-center justify-between gap-2 rounded-md border border-border-subtle bg-surface-secondary px-2.5 py-2 text-left text-xs transition-colors hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span className="font-mono text-ink">{entry.patient.id}</span>
                  <span className="font-mono font-medium text-module-graph">
                    {entry.similarity.toFixed(2)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-ink-muted">
            No neighbours meet the current similarity threshold.
          </p>
        )}
      </div>

      <div className="space-y-3 border-t border-border-subtle pt-3">
        <div>
          <h3 className="text-sm font-semibold text-ink">
            Feature Comparison
          </h3>
          <p className="mt-1 text-[11px] text-ink-muted">
            Selected patient vs. {comparisonPatient?.id ?? "nearest neighbour"}
          </p>
        </div>
        {comparisonPatient ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[250px] text-left text-[11px]">
              <thead>
                <tr className="border-b border-border-subtle text-ink-muted">
                  <th className="py-2 font-medium">Feature</th>
                  <th className="py-2 font-medium">{selectedPatient.id}</th>
                  <th className="py-2 font-medium">{comparisonPatient.id}</th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature) => {
                  const same = feature.selected === feature.comparison;
                  return (
                    <tr
                      key={feature.label}
                      className="border-b border-border-subtle last:border-0"
                    >
                      <th className="py-2 font-medium text-ink-secondary">
                        {feature.label}
                      </th>
                      <td className="py-2 text-ink">{feature.selected}</td>
                      <td className="py-2 text-ink">
                        {feature.comparison}
                        <span
                          className={`ml-1 ${same ? "text-info" : "text-warning"}`}
                        >
                          {same ? "Shared" : "Different"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-ink-muted">
            Adjust the neighbourhood controls to show a comparable node.
          </p>
        )}
      </div>

      <p className="flex items-start gap-2 rounded-md bg-info-soft p-2.5 text-xs leading-4 text-on-info-soft">
        <Network className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        Similarity indicates feature overlap and is not a diagnosis or
        confirmed clinical relationship.
      </p>
    </Card>
  );
}
