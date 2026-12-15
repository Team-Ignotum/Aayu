
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type DatasetBreadcrumbsProps = {
  currentPage: string;
};

export default function DatasetBreadcrumbs({
  currentPage,
}: DatasetBreadcrumbsProps) {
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

        <li
          aria-current="page"
          className="font-medium text-ink"
        >
          {currentPage}
        </li>
      </ol>
    </nav>
  );
}
