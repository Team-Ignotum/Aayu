
import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ================= DATASET PARTITION BREADCRUMBS =================

export default function DatasetPartitionBreadcrumbs() {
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

        <li>
          <Link
            href="/data-management/data-preparation/feature-selection"
            className="text-ink-muted transition-colors hover:text-primary"
          >
            Feature Selection
          </Link>
        </li>

        <li aria-hidden="true">
          <ChevronRight
            size={14}
            className="text-ink-muted"
          />
        </li>

        <li>
          <Link
            href="/data-management/data-preparation/results"
            className="text-ink-muted transition-colors hover:text-primary"
          >
            Preprocessing Results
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
          Dataset Partition Configuration
        </li>

      </ol>
    </nav>
  );
}
