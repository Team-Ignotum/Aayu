import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Bot,
  Boxes,
  Brain,
  Database,
  FileText,
  FlaskConical,
  FolderKanban,
  LayoutDashboard,
  Network,
  Settings,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react";

export interface NavigationItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface NavigationSection {
  label: string;
  items: NavigationItem[];
}

export const navigationSections: NavigationSection[] = [
  {
    label: "Workspace",
    items: [
      {
        label: "Overview",
        href: "/workspace/overview",
        icon: LayoutDashboard,
      },
      {
        label: "Projects",
        href: "/workspace/projects",
        icon: FolderKanban,
      },
    ],
  },
  {
    label: "Data Management",
    items: [
      {
        label: "Datasets",
        href: "/data-management/dataset",
        icon: Database,
      },
      {
        label: "Data Preparation",
        href: "/data-management/data-preparation",
        icon: SlidersHorizontal,
      },
    ],
  },
  {
    label: "Predictive Intelligence",
    items: [
      {
        label: "Model Training",
        href: "/predictive-intelligence/model-training",
        icon: Brain,
      },
      {
        label: "Patient Graphs",
        href: "/predictive-intelligence/patient-graph",
        icon: Network,
      },
      {
        label: "Experiments",
        href: "/predictive-intelligence/experiments",
        icon: FlaskConical,
      },
    ],
  },
  {
    label: "Results and Utilization",
    items: [
      {
        label: "Model Evaluation",
        href: "/result-utilization/model-evaluation",
        icon: BarChart3,
      },
      {
        label: "Model Registry",
        href: "/result-utilization/model-registry",
        icon: Boxes,
      },
      {
        label: "Predictions",
        href: "/result-utilization/predictions",
        icon: TrendingUp,
      },
    ],
  },
  {
    label: "Intelligent Assistance",
    items: [
      {
        label: "AI Assistant",
        href: "/intelligent-assistance",
        icon: Bot,
      },
    ],
  },
  {
    label: "Management",
    items: [
      {
        label: "Reports",
        href: "/management/reports",
        icon: FileText,
      },
      {
        label: "Settings",
        href: "/management/settings",
        icon: Settings,
      },
    ],
  },
];