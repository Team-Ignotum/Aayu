import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface ModelEvaluationBreadcrumbsProps {
  detailedAnalysis?: boolean;
  modelComparison?: boolean;
  statisticalAnalysis?: boolean;
}

export default function ModelEvaluationBreadcrumbs({
  detailedAnalysis = false,
  modelComparison = false,
  statisticalAnalysis = false,
}: ModelEvaluationBreadcrumbsProps) {
  const isSubpage = detailedAnalysis || modelComparison || statisticalAnalysis;
  const currentPage = detailedAnalysis
    ? "Detailed Error & Threshold Analysis"
    : modelComparison
      ? "Model Comparison"
      : statisticalAnalysis
        ? "Statistical Analysis"
      : "Model Evaluation";

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
        <li>Results and Utilization</li>
        <li aria-hidden="true">
          <ChevronRight size={14} className="text-ink-muted" />
        </li>
        {isSubpage && (
          <>
            <li>
              <Link
                href="/result-utilization/model-evaluation"
                className="transition-colors hover:text-primary"
              >
                Model Evaluation
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} className="text-ink-muted" />
            </li>
          </>
        )}
        {statisticalAnalysis && (
          <>
            <li>
              <Link
                href="/result-utilization/model-evaluation/model-comparison"
                className="transition-colors hover:text-primary"
              >
                Model Comparison
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} className="text-ink-muted" />
            </li>
          </>
        )}
        <li aria-current="page" className="font-medium text-ink">
          {statisticalAnalysis ? "Statistical Analysis & Hypothesis Testing" : currentPage}
        </li>
      </ol>
    </nav>
  );
}
