"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

import ModelRegistryBreadcrumbs from "@/components/breadcrumbs/results-and-utilization/ModelRegistryBreadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const models = [
  {
    name: "GCN v1.0",
    details: "IHD Lifestyle & Symptom v1.2 Â· Graph IHD-kNN-k8",
    family: "Graph Neural Network",
    familyVariant: "graph",
    experiment: "EXP-003",
    recall: "88.4%",
    rocAuc: "0.904",
    status: "Active",
  },
  {
    name: "GraphSAGE v1.0",
    details: "IHD Lifestyle & Symptom v1.2 Â· Graph IHD-kNN-k8",
    family: "Graph Neural Network",
    familyVariant: "graph",
    experiment: "EXP-004",
    recall: "87.9%",
    rocAuc: "0.898",
    status: "Standby",
  },
  {
    name: "Random Forest v1.0",
    details: "IHD Lifestyle & Symptom v1.2 Â· 9 Selected Predictors",
    family: "Conventional ML",
    familyVariant: "ml",
    experiment: "EXP-001",
    recall: "86.5%",
    rocAuc: "0.892",
    status: "Active",
  },
  {
    name: "Support Vector Machine v1.0",
    details: "IHD Lifestyle & Symptom v1.2 Â· RBF Kernel",
    family: "Conventional ML",
    familyVariant: "ml",
    experiment: "EXP-002",
    recall: "83.2%",
    rocAuc: "0.864",
    status: "Archived",
  },
] as const;

function statusVariant(status: (typeof models)[number]["status"]) {
  return status === "Active" ? ("success" as const) : ("secondary" as const);
}

export default function ModelRegistryPage() {
  const [query, setQuery] = useState("");
  const [familyFilter, setFamilyFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredModels = models.filter((model) => {
    const search = query.trim().toLowerCase();
    const matchesSearch =
      search.length === 0 ||
      `${model.name} ${model.details} ${model.family} ${model.experiment}`
        .toLowerCase()
        .includes(search);
    const matchesFamily = familyFilter === "all" || model.family === familyFilter;
    const matchesStatus = statusFilter === "all" || model.status === statusFilter;
    return matchesSearch && matchesFamily && matchesStatus;
  });

  return (
    <main className="min-h-[calc(100dvh-48px)] bg-main-bg">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 p-4 sm:p-6 lg:p-8">
        <ModelRegistryBreadcrumbs />
        <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-[28px] leading-[34px] font-semibold text-ink">
              Model Registry
            </h1>
            <p className="mt-1 text-sm leading-5 text-ink-secondary">
              Saved conventional and graph-based models ready for inspection and
              prediction. Synthetic demonstration data.
            </p>
          </div>
          <Button className="shrink-0 self-start sm:self-auto" asChild>
            <Link href="/result-utilization/predictions/individual">
              Run Individual Prediction
            </Link>
          </Button>
        </header>

        <section
          aria-label="Model registry summary"
          className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
        >
          <Card className="gap-2 p-4">
            <p className="text-xs leading-4 text-ink-muted">Saved Models</p>
            <p className="text-[32px] leading-[38px] font-semibold tabular-nums text-ink">
              {models.length}
            </p>
          </Card>
          <Card className="gap-2 p-4">
            <p className="text-xs leading-4 text-ink-muted">Active for Prediction</p>
            <p className="text-[32px] leading-[38px] font-semibold tabular-nums text-on-success-soft">
              {models.filter((model) => model.status === "Active").length}
            </p>
          </Card>
          <Card className="gap-2 p-4">
            <p className="text-xs leading-4 text-ink-muted">Top Validation Recall</p>
            <p className="text-[32px] leading-[38px] font-semibold tabular-nums text-module-graph">
              88.4%
            </p>
          </Card>
          <Card className="gap-2 p-4">
            <p className="text-xs leading-4 text-ink-muted">Top Validation ROC-AUC</p>
            <p className="text-[32px] leading-[38px] font-semibold tabular-nums text-ink">
              0.904
            </p>
          </Card>
        </section>

        <section
          aria-label="Filter saved models"
          className="flex flex-col gap-2 rounded-lg border border-border-subtle bg-surface p-3 sm:flex-row sm:items-center"
        >
          <label className="relative min-w-0 flex-1">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search saved models or experiment ID..."
              aria-label="Search saved models or experiment ID"
              className="h-9 pl-9 text-xs"
            />
          </label>

          <Select value={familyFilter} onValueChange={setFamilyFilter}>
            <SelectTrigger className="h-9 w-full text-xs sm:w-40" aria-label="Filter by model family">
              <SelectValue placeholder="All Families" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Families</SelectItem>
              <SelectItem value="Conventional ML">Conventional ML</SelectItem>
              <SelectItem value="Graph Neural Network">Graph Neural Network</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-9 w-full text-xs sm:w-36" aria-label="Filter by model status">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Standby">Standby</SelectItem>
              <SelectItem value="Archived">Archived</SelectItem>
            </SelectContent>
          </Select>

          <p aria-live="polite" className="shrink-0 text-xs text-ink-muted sm:ml-auto">
            Showing {filteredModels.length} of {models.length} saved models
          </p>
        </section>

        <Card className="gap-0 p-0">
          <Table className="min-w-[880px]">
            <TableHeader>
              <TableRow>
                <TableHead>Model &amp; Version</TableHead>
                <TableHead>Family</TableHead>
                <TableHead>Experiment</TableHead>
                <TableHead>Recall</TableHead>
                <TableHead>ROC-AUC</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredModels.length > 0 ? (
                filteredModels.map((model) => (
                  <TableRow key={model.experiment}>
                    <TableCell className="min-w-52">
                      <span className="block font-medium text-ink">{model.name}</span>
                      <span className="mt-0.5 block text-xs leading-4 text-ink-muted">
                        {model.details}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={model.familyVariant}>{model.family}</Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{model.experiment}</TableCell>
                    <TableCell className="tabular-nums">{model.recall}</TableCell>
                    <TableCell className="tabular-nums">{model.rocAuc}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant(model.status)}>{model.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-1.5">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/result-utilization/model-registry/${model.experiment}`}>
                            Details
                          </Link>
                        </Button>
                        {model.status === "Archived" ? (
                          <Button variant="outline" size="sm" asChild>
                            <Link href="/result-utilization/predictions/batch">Batch</Link>
                          </Button>
                        ) : (
                          <Button variant="secondary" size="sm" asChild>
                            <Link href="/result-utilization/predictions/individual">Predict</Link>
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center text-ink-muted">
                    No models match these filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Card>
      </div>
    </main>
  );
}

