"use client";

import Link from "next/link";

import {
  Bot,
  Brain,
  Database,
  FileUp,
  FlaskConical,
  FolderKanban,
  Network,
  Plus,
  TrendingUp,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { cn } from "@/lib/utils";

import OverviewDetails from "./OverviewDetails";

// ================= SUMMARY DATA =================

const summaryCards = [
  {
    title: "Active Projects",
    value: "4",
    description: "1 primary IHD study",
    icon: FolderKanban,
    iconClass: "bg-primary-soft text-primary",
  },
  {
    title: "Available Datasets",
    value: "6",
    description: "2,000 synthetic IHD records",
    icon: Database,
    iconClass: "bg-info-soft text-info",
  },
  {
    title: "Trained Models",
    value: "8",
    description: "4 ML • 4 Graph/GNN",
    icon: Brain,
    iconClass: "bg-module-graph-soft text-module-graph",
  },
  {
    title: "Experiments",
    value: "14",
    description: "Best Recall: 88.4%",
    icon: FlaskConical,
    iconClass: "bg-module-experiment-soft text-module-experiment",
    descriptionClass: "text-on-success-soft",
  },
];

// ================= QUICK ACTIONS =================

const quickActions = [
  {
    label: "Upload Dataset",
    href: "/data-management/dataset/upload",
    icon: FileUp,
    iconClass: "text-primary",
  },
  {
    label: "Train Model",
    href: "/predictive-intelligence/model-training",
    icon: Brain,
    iconClass: "text-primary",
  },
  {
    label: "Construct Patient Graph",
    href: "/predictive-intelligence/patient-graph",
    icon: Network,
    iconClass: "text-module-graph",
  },
  {
    label: "Make Prediction",
    href: "/result-utilization/predictions",
    icon: TrendingUp,
    iconClass: "text-info",
  },
  {
    label: "Ask AI Assistant",
    href: "/intelligent-assistance",
    icon: Bot,
    iconClass: "text-module-ai",
  },
];

// ================= MAIN OVERVIEW PAGE =================

export default function OverviewPage() {
  return (
    <div className="min-w-0 space-y-6 bg-background p-4 sm:p-6 lg:p-8">

      {/* ================= WELCOME SECTION ================= */}

      <section className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">

          <h1 className="text-2xl font-semibold tracking-tight text-ink lg:text-3xl">
            Welcome back, Dr. Ananya Rao
          </h1>

          <p className="mt-1 text-sm leading-6 text-ink-secondary">
            Active workspace:{" "}

            <span className="font-semibold">
              IHD Predictive Modelling Study
            </span>

            {" • "}Guided Mode active
          </p>

        </div>

        <Button asChild size="lg">
          <Link href="/workspace/projects">
            <Plus />
            Create Project
          </Link>
        </Button>

      </section>

      {/* ================= SUMMARY CARDS ================= */}

      <section
        aria-label="Workspace summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >

        {summaryCards.map((item) => {
          const Icon = item.icon;

          return (
            <Card
              key={item.title}
              className="min-w-0 gap-4"
            >

              <div className="flex items-center justify-between gap-2">

                <h2 className="text-sm font-semibold text-ink-secondary">
                  {item.title}
                </h2>

                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-md",
                    item.iconClass,
                  )}
                >
                  <Icon size={18} aria-hidden="true" />
                </span>

              </div>

              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">

                <p className="text-3xl font-semibold leading-none tracking-tight text-ink tabular-nums">
                  {item.value}
                </p>

                <p
                  className={cn(
                    "text-xs text-ink-secondary",
                    item.descriptionClass,
                  )}
                >
                  {item.description}
                </p>

              </div>

            </Card>
          );
        })}

      </section>

      {/* ================= QUICK ACTIONS ================= */}

      <Card>

        <CardHeader className="flex flex-wrap items-center justify-between gap-2">

          <CardTitle className="text-lg">
            Quick Actions
          </CardTitle>

          <p className="text-xs text-ink-secondary">
            Jump directly into a guided workflow
          </p>

        </CardHeader>

        <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">

          {quickActions.map((item) => {
            const Icon = item.icon;

            return (
              <Button
                key={item.href}
                asChild
                variant="outline"
                className="h-auto min-h-16 w-full flex-col items-start justify-center gap-2 whitespace-normal px-3 py-3 text-left"
              >

                <Link href={item.href}>

                  <Icon
                    className={cn(
                      "size-5",
                      item.iconClass,
                    )}
                    aria-hidden="true"
                  />

                  <span>{item.label}</span>

                </Link>

              </Button>
            );
          })}

        </CardContent>

      </Card>

      {/* ================= DASHBOARD DETAILS ================= */}

      <OverviewDetails />

    </div>
  );
}