
import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ================= BREADCRUMB TYPES =================

type EDABreadcrumbsProps = {
  datasetId: string;
};

// ================= EDA BREADCRUMBS =================

export default function EDABreadcrumbs({
  datasetId,
}: EDABreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">

      <ol className="flex flex-wrap items-center gap-2 text-xs">

        {/* ================= DATASET LIBRARY ================= */}

        <li>
          <Link
            href="/data-management/dataset"
            className="text-ink-muted transition-colors hover:text-primary"
          >
            Dataset Library
          </Link>
        </li>

        <li aria-hidden="true">
          <ChevronRight
            size={14}
            className="text-ink-muted"
          />
        </li>

        {/* ================= DATASET PREVIEW ================= */}

        <li>
          <Link
            href={`/data-management/dataset/preview/${datasetId}`}
            className="text-ink-muted transition-colors hover:text-primary"
          >
            Dataset Preview
          </Link>
        </li>

        <li aria-hidden="true">
          <ChevronRight
            size={14}
            className="text-ink-muted"
          />
        </li>

        {/* ================= CURRENT PAGE ================= */}

        <li
          aria-current="page"
          className="font-medium text-ink"
        >
          Exploratory Data Analysis
        </li>

      </ol>

    </nav>
  );
}
