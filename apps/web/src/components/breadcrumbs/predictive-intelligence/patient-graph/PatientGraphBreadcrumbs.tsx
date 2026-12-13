import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PatientGraphBreadcrumbsProps {
  onPatientGraphsClick: () => void;
}

export function PatientGraphBreadcrumbs({
  onPatientGraphsClick,
}: PatientGraphBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
        <li>
          <Link
            href="/predictive-intelligence/patient-graph"
            onClick={onPatientGraphsClick}
            className="transition-colors hover:text-ink"
          >
            Patient Graphs
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="size-3" />
        </li>
        <li aria-current="page" className="font-medium text-ink">
          Generate Patient Graphs
        </li>
      </ol>
    </nav>
  );
}
