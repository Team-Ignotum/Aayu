import Link from "next/link";
import { Info } from "lucide-react";
import { notFound } from "next/navigation";

import ModelRegistryBreadcrumbs from "@/components/breadcrumbs/results-and-utilization/ModelRegistryBreadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ModelDetail {
  name: string;
  family: string;
  familyVariant: "ml" | "graph";
  status: string;
  experiment: string;
  recall: string;
  rocAuc: string;
  specificity: string;
  f1Score: string;
  lineage: [string, string, boolean?][];
  architecture: [string, string, boolean?][];
}

const modelDetails: Record<string, ModelDetail> = {
  "EXP-003": {
    name: "GCN v1.0",
    family: "Graph Neural Network",
    familyVariant: "graph",
    status: "Active for Prediction",
    experiment: "EXP-003",
    recall: "88.4%",
    rocAuc: "0.904",
    specificity: "89.9%",
    f1Score: "0.861",
    lineage: [
      ["Training Dataset", "IHD Lifestyle & Symptom Dataset (v1.2)"],
      ["Retained Records", "1,994 (70 / 15 / 15 split)"],
      ["Preprocessing Pipeline", "ihd_scaler_encoder_v1.0", true],
      ["Similarity Graph", "IHD-kNN-k8 (1,994 nodes, 15,952 edges)", true],
      ["Selected Predictors", "9 features (14 encoded inputs)"],
    ],
    architecture: [
      ["Architecture", "2-Layer Graph Convolutional Network"],
      ["Hidden Channels", "64", true],
      ["Dropout Rate", "0.25", true],
      ["Learning Rate & Optimizer", "0.005 (Adam, weight decay 5e-4)", true],
      ["Early Stopping Epoch", "Epoch 84 of 120", true],
    ],
  },
  "EXP-004": {
    name: "GraphSAGE v1.0",
    family: "Graph Neural Network",
    familyVariant: "graph",
    status: "Standby",
    experiment: "EXP-004",
    recall: "87.9%",
    rocAuc: "0.898",
    specificity: "89.2%",
    f1Score: "0.866",
    lineage: [
      ["Training Dataset", "IHD Lifestyle & Symptom Dataset (v1.2)"],
      ["Retained Records", "1,994 (70 / 15 / 15 split)"],
      ["Preprocessing Pipeline", "ihd_scaler_encoder_v1.0", true],
      ["Similarity Graph", "IHD-kNN-k8 (1,994 nodes, 15,952 edges)", true],
      ["Selected Predictors", "9 features (14 encoded inputs)"],
    ],
    architecture: [
      ["Architecture", "2-Layer GraphSAGE Network"],
      ["Hidden Channels", "64", true],
      ["Dropout Rate", "0.25", true],
      ["Learning Rate & Optimizer", "0.005 (Adam, weight decay 5e-4)", true],
      ["Early Stopping Epoch", "Epoch 92 of 120", true],
    ],
  },
  "EXP-001": {
    name: "Random Forest v1.0",
    family: "Conventional ML",
    familyVariant: "ml",
    status: "Active for Prediction",
    experiment: "EXP-001",
    recall: "86.5%",
    rocAuc: "0.892",
    specificity: "89.8%",
    f1Score: "0.858",
    lineage: [
      ["Training Dataset", "IHD Lifestyle & Symptom Dataset (v1.2)"],
      ["Retained Records", "1,994 (70 / 15 / 15 split)"],
      ["Preprocessing Pipeline", "ihd_scaler_encoder_v1.0", true],
      ["Similarity Graph", "Not required"],
      ["Selected Predictors", "9 features (14 encoded inputs)"],
    ],
    architecture: [
      ["Architecture", "Random Forest Classifier"],
      ["Number of Trees", "300", true],
      ["Maximum Depth", "12", true],
      ["Split Criterion", "Gini impurity", true],
      ["Feature Importance", "Available"],
    ],
  },
  "EXP-002": {
    name: "Support Vector Machine v1.0",
    family: "Conventional ML",
    familyVariant: "ml",
    status: "Archived",
    experiment: "EXP-002",
    recall: "83.2%",
    rocAuc: "0.864",
    specificity: "87.2%",
    f1Score: "0.829",
    lineage: [
      ["Training Dataset", "IHD Lifestyle & Symptom Dataset (v1.2)"],
      ["Retained Records", "1,994 (70 / 15 / 15 split)"],
      ["Preprocessing Pipeline", "ihd_scaler_encoder_v1.0", true],
      ["Similarity Graph", "Not required"],
      ["Selected Predictors", "9 features (14 encoded inputs)"],
    ],
    architecture: [
      ["Architecture", "Support Vector Machine"],
      ["Kernel", "Radial Basis Function (RBF)", true],
      ["Regularization (C)", "1.0", true],
      ["Gamma", "Scale", true],
      ["Class Weight", "Balanced"],
    ],
  },
};

function DetailList({ items }: { items: ModelDetail["lineage"] }) {
  return (
    <dl>
      {items.map(([label, value, technical]) => (
        <div
          key={label}
          className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] items-center gap-3 border-b border-border-subtle py-2 last:border-b-0"
        >
          <dt className="text-xs leading-4 text-ink-secondary">{label}</dt>
          <dd
            className={`text-right text-xs leading-4 text-ink ${
              technical ? "font-mono" : ""
            }`}
          >
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default async function ModelDetailsPage({
  params,
}: {
  params: Promise<{ modelId: string }>;
}) {
  const { modelId } = await params;
  const model = modelDetails[modelId.toUpperCase()];

  if (!model) notFound();

  const metrics = [
    { label: "Recall (Sensitivity)", value: model.recall, tone: "text-module-graph" },
    { label: "ROC-AUC", value: model.rocAuc, tone: "text-ink" },
    { label: "Specificity", value: model.specificity, tone: "text-ink" },
    { label: "F1-Score", value: model.f1Score, tone: "text-ink" },
  ];

  return (
    <main className="min-h-[calc(100dvh-48px)] bg-main-bg">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 p-4 sm:p-6 lg:p-8">
        <ModelRegistryBreadcrumbs currentPage="Model Details" modelDetails />
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-[24px] leading-[30px] font-semibold text-ink">
                {model.name}
              </h1>
              <Badge variant={model.familyVariant}>{model.family}</Badge>
              <Badge variant={model.status === "Active for Prediction" ? "success" : "secondary"}>
                {model.status}
              </Badge>
            </div>
            <p className="mt-1 text-xs leading-4 text-ink-secondary">
              Experiment <span className="font-mono">{model.experiment}</span>
              {" Â· "}Saved by Dr. Ananya Rao
              {" Â· "}Project: IHD Predictive Modelling Study
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button variant="outline" asChild>
              <Link href={`/result-utilization/predictions/batch?model=${model.experiment}`}>
                Batch Predict
              </Link>
            </Button>
            <Button asChild>
              <Link href={`/result-utilization/predictions/individual?model=${model.experiment}`}>
                Individual Predict
              </Link>
            </Button>
          </div>
        </header>

        <div
          role="note"
          className="flex items-start gap-2 rounded-lg border border-info/30 bg-info-soft px-3 py-2.5 text-xs leading-4 text-on-info-soft"
        >
          <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>
            Validation metrics are measured on a synthetic retrospective split
            (n = 300) and <span className="font-semibold">do not establish clinical suitability, safety, or diagnostic validity</span>
            {" for real-world patient care."}
          </p>
        </div>

        <section
          aria-label="Model validation metrics"
          className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
        >
          {metrics.map((metric) => (
            <Card key={metric.label} className="gap-2 p-4">
              <p className="text-xs leading-4 text-ink-muted">{metric.label}</p>
              <p className={`text-[28px] leading-[34px] font-semibold tabular-nums ${metric.tone}`}>
                {metric.value}
              </p>
            </Card>
          ))}
        </section>

        <section className="grid gap-4 xl:grid-cols-2">
          <Card className="gap-3 p-4">
            <h2 className="text-[15px] leading-[22px] font-semibold text-ink">
              Artifact Lineage &amp; Dependencies
            </h2>
            <DetailList items={model.lineage} />
          </Card>

          <Card className="gap-3 p-4">
            <h2 className="text-[15px] leading-[22px] font-semibold text-ink">
              Model Architecture &amp; Hyperparameters
            </h2>
            <DetailList items={model.architecture} />
          </Card>
        </section>
      </div>
    </main>
  );
}


