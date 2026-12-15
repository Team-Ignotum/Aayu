import { AlertTriangle } from "lucide-react";

import { demoPreparedDataset } from "@/lib/patient-graph-demo-data";

export function PrivacyLeakagePanel() {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-warning/30 bg-warning-soft p-4 text-on-warning-soft">
      <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <p className="text-sm leading-5">
        <span className="font-semibold">Privacy and leakage safeguards:</span>{" "}
        the demo target ({demoPreparedDataset.targetColumn}) and identifier
        columns ({demoPreparedDataset.identifierColumns.join(", ")}) are
        excluded from selectable predictors. Backend leakage checks are not
        connected, and no graph service is available to verify this
        configuration.
      </p>
    </div>
  );
}
