import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function TrainedModelRegistrationBreadcrumbs() {
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
        <li>
          <Link
            href="/predictive-intelligence/patient-graph"
            className="transition-colors hover:text-ink"
          >
            Patient Graphs
          </Link>
        </li>
        <li aria-hidden="true"><ChevronRight className="size-3" /></li>
        <li>
          <Link
            href="/predictive-intelligence/patient-graph/generate"
            className="transition-colors hover:text-ink"
          >
            Generate Patient Graphs
          </Link>
        </li>
        <li aria-hidden="true"><ChevronRight className="size-3" /></li>
        <li>
          <Link
            href="/predictive-intelligence/patient-graph/generate/analysis"
            className="transition-colors hover:text-ink"
          >
            Graph Analysis
          </Link>
        </li>
        <li aria-hidden="true"><ChevronRight className="size-3" /></li>
        <li>
          <Link
            href="/predictive-intelligence/patient-graph/generate/analysis/configure"
            className="transition-colors hover:text-ink"
          >
            GNN Model Configuration
          </Link>
        </li>
        <li aria-hidden="true"><ChevronRight className="size-3" /></li>
        <li>
          <Link
            href="/predictive-intelligence/patient-graph/generate/analysis/configure/training"
            className="transition-colors hover:text-ink"
          >
            Training Monitor
          </Link>
        </li>
        <li aria-hidden="true"><ChevronRight className="size-3" /></li>
        <li aria-current="page" className="font-medium text-ink">
          Trained Model Registration
        </li>
      </ol>
    </nav>
  );
}
