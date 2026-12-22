import { AlertTriangle, CircleCheck, CircleHelp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { demoGraphAnalysis } from "@/lib/patient-graph-demo-data";

const checkDescriptions: Record<string, string> = {
  "Node feature integrity": "Feature schema checks are illustrative only.",
  "Edge integrity": "No edge list was loaded or validated.",
  "Missing node features": "Missing-feature statistics are demo values.",
  "Invalid edge weights": "Edge weights have not been computed.",
  "Target leakage checks": "Requires a backend graph validation service.",
  "Identifier exclusion checks": "Requires server-side schema verification.",
  "Dataset split integrity": "Label split isolation is not enforced here.",
};

export function GraphValidationReadiness() {
  const hasWarnings = demoGraphAnalysis.readinessWarnings.length > 0;

  return (
    <section className="grid gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>Graph Validation Panel</CardTitle>
            <Badge variant="info">Demo checklist · not verified</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {demoGraphAnalysis.checks.map((check) => {
            const verified = check.status === "demo-pass";
            const warning = check.status === "warning";
            const Icon = verified
              ? CircleCheck
              : warning
                ? AlertTriangle
                : CircleHelp;

            return (
              <div
                key={check.label}
                className="flex items-start gap-2 rounded-md border border-border-subtle bg-surface-secondary p-3"
              >
                <Icon
                  aria-hidden="true"
                  className={`mt-0.5 size-4 shrink-0 ${
                    verified
                      ? "text-info"
                      : warning
                        ? "text-warning"
                        : "text-ink-muted"
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-ink">{check.label}</p>
                  <p className="mt-1 text-xs leading-4 text-ink-secondary">
                    {checkDescriptions[check.label]}
                  </p>
                </div>
                <Badge
                  variant={
                    verified ? "info" : warning ? "warning" : "secondary"
                  }
                >
                  {verified ? "Demo pass" : warning ? "Warning" : "Unverified"}
                </Badge>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card className="gap-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-ink">
            GNN Readiness Assessment
          </h2>
          <Badge variant={hasWarnings ? "warning" : "success"}>
            {hasWarnings ? "Ready with Warnings · Demo" : "Ready for GNN Training"}
          </Badge>
        </div>
        <p className="text-xs leading-5 text-ink-secondary">
          This readiness state is illustrative. The graph, feature integrity,
          leakage checks, and split enforcement have not been validated by a
          service.
        </p>
        <ul className="space-y-2 border-t border-border-subtle pt-3">
          {demoGraphAnalysis.readinessWarnings.map((warning) => (
            <li
              key={warning}
              className="flex items-start gap-2 text-xs leading-4 text-ink-secondary"
            >
              <AlertTriangle
                className="mt-0.5 size-3.5 shrink-0 text-warning"
                aria-hidden="true"
              />
              {warning}
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
