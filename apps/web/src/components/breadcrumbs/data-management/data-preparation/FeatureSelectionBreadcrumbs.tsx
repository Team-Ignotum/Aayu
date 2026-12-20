
import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ================= FEATURE SELECTION BREADCRUMBS =================

export default function FeatureSelectionBreadcrumbs() {
  return (
    <nav aria-label="Breadcrumb">

      <ol className="flex flex-wrap items-center gap-2 text-xs">

        <li>
          <Link
            href="/data-management/data-preparation"
            className="text-ink-muted transition-colors hover:text-primary"
          >
            Preprocessing Configuration
          </Link>
        </li>

        <li aria-hidden="true">
          <ChevronRight
            size={14}
            className="text-ink-muted"
          />
        </li>

        <li
          aria-current="page"
          className="font-medium text-ink"
        >
          Feature Selection
        </li>

      </ol>

    </nav>
  );
}
