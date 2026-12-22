"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Bell,
  Bot,
  ChevronDown,
  Menu,
  Search,
  Settings,
  UserRound,
} from "lucide-react";

import { navigationSections } from "@/config/navigation";

export function AppHeader() {
  const pathname = usePathname();
  const [activeMode, setActiveMode] = useState<"Guided" | "Advanced">("Guided");
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const workspaceMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!overviewOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !workspaceMenuRef.current?.contains(event.target)
      ) {
        setOverviewOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOverviewOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [overviewOpen]);

  const workspacePages = navigationSections
    .flatMap((section) => section.items)
    .filter((item) => item.label !== "AI Assistant");

  const routeTitles: Record<string, string> = {
  const patientGraphRouteTitles: Record<string, string> = {
    "/predictive-intelligence/patient-graph/generate/analysis/configure/training/register":
      "Trained Model Registration",
    "/predictive-intelligence/patient-graph/generate/analysis/configure/training":
      "GNN Training Monitor",
    "/predictive-intelligence/patient-graph/generate/analysis/explorer":
      "Patient Graph Explorer",
    "/predictive-intelligence/patient-graph/generate/analysis/configure":
      "GNN Model Configuration",
    "/predictive-intelligence/patient-graph/generate/analysis":
      "Graph Analysis",
    "/predictive-intelligence/patient-graph/explorer":
      "Patient Graph Explorer",
    "/predictive-intelligence/patient-graph/generate":
      "Generate Patient Graphs",
    "/predictive-intelligence/model-training/monitor": "Training Monitor",
    "/predictive-intelligence/model-training/optimization":
      "Hyperparameter Optimization",
    "/predictive-intelligence/model-training/configuration":
      "Training Configuration",
    "/model-evaluation/detailed-analysis": "Detailed Model Analysis",
    "/model-evaluation/model-comparison/statistical-analysis":
      "Statistical Analysis",
    "/model-evaluation/model-comparison": "Model Comparison",
  };
  const activeTitle =
    routeTitles[pathname] ??
    "/predictive-intelligence/patient-graph/generate/analysis":
      "Graph Analysis",
    "/predictive-intelligence/patient-graph/generate/analysis/configure":
      "GNN Model Configuration",
    "/predictive-intelligence/patient-graph/explorer": "Patient Graph Explorer",
    "/predictive-intelligence/patient-graph/generate": "Generate Patient Graphs",
  };
  const activeTitle =
    patientGraphRouteTitles[pathname] ??
    workspacePages.find(
      (item) =>
        pathname === item.href || pathname.startsWith(`${item.href}/`),
    )?.label ??
    "Overview";

  return (
    <header className="sticky top-0 z-20 flex h-12 shrink-0 items-center border-b border-border-subtle bg-surface px-2 md:px-3">
      <div className="relative" ref={workspaceMenuRef}>
        <button
          type="button"
          aria-label={overviewOpen ? "Close workspace menu" : "Open workspace menu"}
          aria-expanded={overviewOpen}
          onClick={() => setOverviewOpen((open) => !open)}
          className="flex h-8 items-center gap-1 rounded-md px-2 text-[12px] font-semibold text-ink hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:px-2.5"
        >
          <Menu size={15} className="mr-1.5 text-ink-muted" />
          <span>{activeTitle}</span>
        </button>

        {overviewOpen && (
          <div className="absolute left-0 top-10 z-30 w-56 rounded-lg border border-border-subtle bg-surface p-1.5 shadow-overlay">
            {workspacePages.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOverviewOpen(false)}
                className="flex h-9 items-center rounded-md px-2.5 text-[12px] font-medium text-ink-secondary hover:bg-surface-secondary hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="mx-2 flex h-8 min-w-0 flex-1 items-center gap-2 rounded-md border border-border-subtle bg-surface-secondary px-2 md:mx-3 md:max-w-105">
        <Search size={14} className="shrink-0 text-ink-muted" />
        <input
          type="search"
          aria-label="Search model"
          placeholder="Search model"
          className="h-full min-w-0 flex-1 bg-transparent text-[12px] text-ink outline-none placeholder:text-ink-muted"
        />
      </div>

      <div className="hidden items-center gap-1 lg:flex">
        {(["Guided", "Advanced"] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            aria-pressed={activeMode === mode}
            onClick={() => setActiveMode(mode)}
            className={`h-7 rounded-md px-2.5 text-[11px] font-medium ${
              activeMode === mode
                ? "bg-primary-soft text-on-primary-soft"
                : "text-ink-secondary hover:bg-surface-secondary hover:text-ink"
            }`}
          >
            {mode}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="ml-1 hidden h-7 items-center gap-1.5 rounded-md border border-border-subtle px-2 text-[11px] font-medium text-ink-secondary hover:bg-surface-secondary sm:inline-flex"
        aria-label="Pipeline status: running"
      >
        <span className="size-1.5 rounded-full bg-success" />
        1 job running
      </button>

      <div className="ml-auto flex items-center gap-1">
        <button
          type="button"
          aria-label="Notifications"
          onClick={() => setHasUnread(false)}
          className="relative flex size-8 items-center justify-center rounded-md text-ink-secondary hover:bg-surface-secondary hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Bell size={15} />
          {hasUnread && (
            <span className="absolute right-1.75 top-1.5 size-1.5 rounded-full bg-primary ring-2 ring-surface" />
          )}
        </button>

        <Link
          href="/intelligent-assistance"
          className="hidden h-8 items-center gap-1.5 rounded-md border border-primary/25 bg-primary-soft px-2.5 text-[11px] font-semibold text-on-primary-soft hover:border-primary/40 sm:flex"
        >
          <Bot size={14} />
          Ask AI
        </Link>

        <div className="relative">
          <button
            type="button"
            aria-label="Open user menu"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((open) => !open)}
            className="ml-1 flex h-8 items-center gap-1.5 rounded-md px-1.5 hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span className="flex size-7 items-center justify-center rounded-md bg-navy text-[9px] font-bold text-on-navy">
              DA
            </span>
            <span className="hidden text-left xl:block">
              <span className="block text-[10px] font-semibold leading-3 text-ink">
                Dr. Ananya Rao
              </span>
              <span className="block text-[9px] leading-3 text-ink-muted">
                Healthcare Professional
              </span>
            </span>
            <ChevronDown size={11} className="hidden text-ink-muted xl:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-10 z-30 w-48 rounded-lg border border-border-subtle bg-surface p-1.5 shadow-overlay">
              <button
                type="button"
                className="flex h-9 w-full items-center gap-2 rounded-md px-2.5 text-[12px] text-ink-secondary hover:bg-surface-secondary"
              >
                <UserRound size={14} />
                Profile
              </button>
              <Link
                href="/management/settings"
                onClick={() => setProfileOpen(false)}
                className="flex h-9 items-center gap-2 rounded-md px-2.5 text-[12px] text-ink-secondary hover:bg-surface-secondary"
              >
                <Settings size={14} />
                Settings
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
