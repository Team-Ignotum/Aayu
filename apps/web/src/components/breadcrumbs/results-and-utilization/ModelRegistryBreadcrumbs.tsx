import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface ModelRegistryBreadcrumbsProps {
  currentPage?: string;
  modelDetails?: boolean;
}

export default function ModelRegistryBreadcrumbs({
  currentPage = "Model Registry",
  modelDetails = false,
}: ModelRegistryBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
        <li>Results and Utilization</li>
        <li aria-hidden="true">
          <ChevronRight size={14} className="text-ink-muted" />
        </li>
        {modelDetails ? (
          <>
            <li>
              <Link
                href="/result-utilization/model-registry"
                className="transition-colors hover:text-primary"
              >
                Model Registry
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} className="text-ink-muted" />
            </li>
          </>
        ) : null}
        <li aria-current="page" className="font-medium text-ink">
          {currentPage}
        </li>
      </ol>
    </nav>
  );
}
