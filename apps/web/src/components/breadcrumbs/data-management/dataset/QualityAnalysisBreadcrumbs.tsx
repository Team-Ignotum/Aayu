
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type QualityAnalysisBreadcrumbsProps = {
  datasetId: string;
};

export default function QualityAnalysisBreadcrumbs({
  datasetId,
}: QualityAnalysisBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">

      <ol className="flex flex-wrap items-center gap-2 text-xs">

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

        <li
          aria-current="page"
          className="font-medium text-ink"
        >
          Data Quality Analysis
        </li>

      </ol>

    </nav>
  );
}
