"use client";

import { useState } from "react";
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Info,
  Layers3,
  Network,
  Sparkles,
  FlaskConical,
  Palette,
  Type,
  Component,
  Ruler,
  PanelsTopLeft,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const tabs = [
  { id: "colors", label: "Colors", icon: Palette },
  { id: "typography", label: "Typography", icon: Type },
  { id: "components", label: "Components", icon: Component },
  { id: "foundations", label: "Foundations", icon: Ruler },
  { id: "layout", label: "Layout", icon: PanelsTopLeft },
] as const;

type TabId = (typeof tabs)[number]["id"];

const brandColors = [
  ["Navy", "#10243A", "#FFFFFF"],
  ["On Navy", "#FFFFFF", "#10243A"],
  ["Navy Secondary", "#183B56", "#FFFFFF"],
  ["On Navy Secondary", "#E2E8F0", "#10243A"],
  ["Primary", "#2563EB", "#FFFFFF"],
  ["On Primary", "#FFFFFF", "#1E293B"],
  ["Primary Hover", "#1D4ED8", "#FFFFFF"],
  ["Primary Soft", "#EFF6FF", "#1E40AF"],
  ["On Primary Soft", "#1E40AF", "#FFFFFF"],
];

const surfaceColors = [
  ["Main Background", "#F4F7FB"],
  ["On Main Background", "#1E293B"],
  ["Surface", "#FFFFFF"],
  ["On Surface", "#1E293B"],
  ["Surface Secondary", "#F8FAFC"],
  ["On Surface Secondary", "#475569"],
  ["Ink", "#1E293B"],
  ["Ink Secondary", "#475569"],
  ["Ink Muted", "#64748B"],
  ["Border Subtle", "#E2E8F0"],
];

const modules = [
  {
    name: "Conventional ML",
    description: "Machine learning models",
    color: "#2563EB",
    icon: Activity,
  },
  {
    name: "Patient Graph / GNN",
    description: "Patient similarity analytics",
    color: "#7C3AED",
    icon: Network,
  },
  {
    name: "AI Assistant",
    description: "Natural language assistance",
    color: "#0D9488",
    icon: Sparkles,
  },
  {
    name: "Research Experiments",
    description: "Experiment tracking",
    color: "#D97706",
    icon: FlaskConical,
  },
];

const moduleSoftColors = [
  ["Graph Soft", "#F5F3FF", "#5B21B6"],
  ["AI Soft", "#F0FDFA", "#115E59"],
  ["Experiment Soft", "#FFFBEB", "#92400E"],
];

const semanticColors = [
  {
    name: "Success",
    color: "#16A34A",
    foreground: "#272727",
    soft: "#F0FDF4",
    softForeground: "#166534",
    icon: CheckCircle2,
  },
  {
    name: "Warning",
    color: "#D97706",
    foreground: "#2A2A2A",
    soft: "#FFFBEB",
    softForeground: "#92400E",
    icon: AlertCircle,
  },
  {
    name: "Error",
    color: "#DC2626",
    foreground: "#FFFFFF",
    soft: "#FEF2F2",
    softForeground: "#991B1B",
    icon: AlertCircle,
  },
  {
    name: "Information",
    color: "#0284C7",
    foreground: "#131313",
    soft: "#F0F9FF",
    softForeground: "#075985",
    icon: Info,
  },
];

const typography = [
  {
    name: "Metric Large",
    size: "32px",
    line: "38px",
    weight: "600",
    tracking: "-0.5px",
    sample: "92.30%",
    className:
      "text-[32px] leading-[38px] tracking-[-0.5px] font-semibold tabular-nums",
  },
  {
    name: "Page Title",
    size: "28px",
    line: "34px",
    weight: "600",
    tracking: "-0.4px",
    sample: "Model Performance",
    className: "text-[28px] leading-[34px] tracking-[-0.4px] font-semibold",
  },
  {
    name: "Section Title",
    size: "18px",
    line: "26px",
    weight: "600",
    tracking: "-0.2px",
    sample: "Prediction Overview",
    className: "text-[18px] leading-[26px] tracking-[-0.2px] font-semibold",
  },
  {
    name: "Card Title",
    size: "15px",
    line: "22px",
    weight: "600",
    tracking: "-0.1px",
    sample: "Random Forest Classifier",
    className: "text-[15px] leading-[22px] tracking-[-0.1px] font-semibold",
  },
  {
    name: "Body",
    size: "14px",
    line: "20px",
    weight: "400",
    tracking: "Normal",
    sample:
      "Patient similarity analysis identifies individuals with comparable characteristics.",
    className: "text-[14px] leading-[20px] font-normal",
  },
  {
    name: "Body Medium",
    size: "14px",
    line: "20px",
    weight: "500",
    tracking: "Normal",
    sample: "Patient prediction results are ready for review.",
    className: "text-[14px] leading-[20px] font-medium",
  },
  {
    name: "Table Text",
    size: "13px",
    line: "18px",
    weight: "400",
    tracking: "Normal",
    sample: "Patient ID · Prediction · Confidence",
    className: "text-[13px] leading-[18px] font-normal",
  },
  {
    name: "Label",
    size: "13px",
    line: "18px",
    weight: "500",
    tracking: "Normal",
    sample: "MODEL CONFIGURATION",
    className: "text-[13px] leading-[18px] font-medium",
  },
  {
    name: "Helper",
    size: "12px",
    line: "16px",
    weight: "400",
    tracking: "Normal",
    sample: "Synthetic demonstration data — not actual patient records.",
    className: "text-[12px] leading-[16px] font-normal",
  },
  {
    name: "Technical Identifier",
    size: "12px",
    line: "16px",
    weight: "500",
    tracking: "Normal",
    sample: "EXP-001 · P-0001 · model_accuracy",
    className: "font-mono text-[12px] leading-[16px] font-medium",
  },
];

const spacing = [4, 8, 12, 16, 20, 24, 32, 40];

const radii = [
  ["Small", "4px"],
  ["Default", "6px"],
  ["Medium", "8px"],
  ["Large", "10px"],
  ["Extra Large", "12px"],
  ["Full", "9999px"],
];

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-ink">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-ink-muted">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}

function ColorSwatch({
  name,
  hex,
  text = "#1E293B",
}: {
  name: string;
  hex: string;
  text?: string;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface">
      <div
        className="flex h-20 items-end p-3"
        style={{ backgroundColor: hex, color: text }}
      >
        <span className="font-mono text-xs font-medium">{hex}</span>
      </div>
      <div className="p-3">
        <p className="text-sm font-medium text-ink">{name}</p>
      </div>
    </div>
  );
}

function TokenValue({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-xs text-ink-muted">{children}</span>;
}

export default function DesignSystemPage() {
  const [activeTab, setActiveTab] = useState<TabId>("colors");
  const [dialogOpen, setDialogOpen] = useState(false);

  const activeTabInfo = tabs.find((tab) => tab.id === activeTab)!;
  

  return (
    <main className="min-h-screen bg-main-bg p-5 md:p-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <Layers3 size={16} />
            Aayu Platform / Design System
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-ink">
            Design System
          </h1>

          <p className="max-w-2xl text-sm leading-6 text-ink-secondary">
            A centralized visual language for the Aayu healthcare predictive
            intelligence platform, based on the original Stitch specification.
          </p>
        </header>

        {/* Tab Navigation */}
        <div className="sticky top-0 z-20 -mx-5 border-b border-border-subtle bg-main-bg/95 px-5 py-3 backdrop-blur-sm md:-mx-10 md:px-10">
          <div
            role="tablist"
            aria-label="Design system sections"
            className="flex gap-2 overflow-x-auto"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                    selected
                      ? "bg-primary text-white shadow-sm"
                      : "border border-border-subtle bg-surface text-ink-secondary hover:bg-surface-secondary"
                  }`}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          aria-label={activeTabInfo.label}
          className="space-y-10"
        >
          {/* COLORS */}
          {activeTab === "colors" && (
            <>
              <Section
                title="Brand Colors"
                description="Core identity, primary interaction colors and their foreground variants."
              >
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {brandColors.map(([name, hex, text]) => (
                    <ColorSwatch key={name} name={name} hex={hex} text={text} />
                  ))}
                </div>
              </Section>

              <Section
                title="Workspace Surfaces"
                description="The clinical workspace hierarchy and text colors."
              >
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
                  {surfaceColors.map(([name, hex]) => (
                    <ColorSwatch key={name} name={name} hex={hex} />
                  ))}
                </div>
              </Section>

              <Section
                title="Module Identity Colors"
                description="Functional accents identify individual platform modules."
              >
                <div className="grid gap-4 md:grid-cols-2">
                  {modules.map((module) => {
                    const Icon = module.icon;
                    return (
                      <div
                        key={module.name}
                        className="flex items-center gap-4 rounded-xl border border-border-subtle bg-surface p-5 shadow-card"
                      >
                        <div
                          className="flex size-12 items-center justify-center rounded-lg text-white"
                          style={{ backgroundColor: module.color }}
                        >
                          <Icon size={22} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-ink">
                            {module.name}
                          </h3>
                          <p className="text-sm text-ink-muted">
                            {module.description}
                          </p>
                        </div>
                        <TokenValue>{module.color}</TokenValue>
                      </div>
                    );
                  })}
                </div>
              </Section>

              <Section
                title="Module Soft Colors"
                description="Soft backgrounds and readable foreground colors for module badges and supporting UI."
              >
                <div className="grid gap-4 sm:grid-cols-3">
                  {moduleSoftColors.map(([name, hex, text]) => (
                    <div
                      key={name}
                      className="rounded-lg border border-border-subtle p-4"
                      style={{ backgroundColor: hex, color: text }}
                    >
                      <p className="font-semibold">{name}</p>
                      <p className="mt-3 font-mono text-xs">{hex}</p>
                      <p className="mt-1 font-mono text-xs">{text}</p>
                    </div>
                  ))}
                </div>
              </Section>

              <Section
                title="Semantic Colors"
                description="Status feedback for system states and user actions."
              >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {semanticColors.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.name}
                        className="space-y-3 rounded-xl border border-border-subtle bg-surface p-4"
                      >
                        <div
                          className="rounded-lg p-3"
                          style={{
                            backgroundColor: item.soft,
                            color: item.softForeground,
                          }}
                        >
                          <div className="flex items-center gap-2 font-semibold">
                            <Icon size={18} />
                            {item.name}
                          </div>
                          <p className="mt-2 font-mono text-xs">{item.soft}</p>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-ink-muted">Base</span>
                          <TokenValue>{item.color}</TokenValue>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-ink-muted">Foreground</span>
                          <TokenValue>{item.foreground}</TokenValue>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-ink-muted">
                            Soft foreground
                          </span>
                          <TokenValue>{item.softForeground}</TokenValue>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Section>
            </>
          )}

          {/* TYPOGRAPHY */}
          {activeTab === "typography" && (
            <>
              <Section
                title="Font Families"
                description="Typography families specified for the Aayu platform."
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-border-subtle bg-surface p-5 shadow-card">
                    <p className="text-xs text-ink-muted">Primary Typeface</p>
                    <h3 className="mt-2 text-2xl font-semibold">Inter</h3>
                    <p className="mt-2 text-sm text-ink-secondary">
                      Used for headings, UI labels, tables and body text.
                    </p>
                  </div>
                  <div className="rounded-xl border border-border-subtle bg-surface p-5 shadow-card">
                    <p className="text-xs text-ink-muted">Monospace Typeface</p>
                    <h3 className="mt-2 font-mono text-2xl font-semibold">
                      JetBrains Mono
                    </h3>
                    <p className="mt-2 text-sm text-ink-secondary">
                      Used for experiment IDs, synthetic patient references and
                      technical identifiers.
                    </p>
                  </div>
                </div>
                <p className="text-xs text-ink-muted">
                  Font family integration is configured separately in the
                  application root layout.
                </p>
              </Section>

              <Section
                title="Typography Scale"
                description="The complete type hierarchy defined by the Stitch specification."
              >
                <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-card">
                  {typography.map((item, index) => (
                    <div
                      key={item.name}
                      className={`grid gap-4 p-5 md:grid-cols-[190px_1fr] ${
                        index !== typography.length - 1
                          ? "border-b border-border-subtle"
                          : ""
                      }`}
                    >
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-ink">
                          {item.name}
                        </p>
                        <TokenValue>
                          {item.size} / {item.line}
                        </TokenValue>
                        <p className="text-xs text-ink-muted">
                          Weight {item.weight} · {item.tracking}
                        </p>
                      </div>
                      <div className={`break-words text-ink ${item.className}`}>
                        {item.sample}
                      </div>
                    </div>
                  ))}
                </div>
              </Section>
            </>
          )}

          {/* COMPONENTS */}
          {activeTab === "components" && (
            <>
              <Section
                title="Button Variants"
                description="Shared Button component with consistent interaction states and variants."
              >
                <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border-subtle bg-surface p-6 shadow-card">
                  <Button>Run Prediction</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="destructive">Delete</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Learn more</Button>
                </div>
              </Section>

              <Section
                title="Form Controls"
                description="Standardized form elements for data entry and configuration."
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Patient Information</CardTitle>
                    <CardDescription>
                      Example form controls using the shared Aayu components.
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-5">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="patient-reference">
                          Patient Reference
                        </Label>
                        <Input
                          id="patient-reference"
                          placeholder="e.g. P-0001"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="patient-age">Age</Label>
                        <Input
                          id="patient-age"
                          type="number"
                          placeholder="Enter age"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Risk Category</Label>
                      <Select defaultValue="moderate">
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select risk category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low Risk</SelectItem>
                          <SelectItem value="moderate">
                            Moderate Risk
                          </SelectItem>
                          <SelectItem value="high">High Risk</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="clinical-notes">Additional Notes</Label>
                      <Textarea
                        id="clinical-notes"
                        placeholder="Enter supporting notes..."
                        rows={3}
                      />
                    </div>
                  </CardContent>

                  <CardFooter className="justify-end gap-2">
                    <Button variant="outline">Cancel</Button>
                    <Button>Save Information</Button>
                  </CardFooter>
                </Card>
              </Section>

              <Section
                title="Status and Module Badges"
                description="Semantic status indicators and module-specific visual identities."
              >
                <Card>
                  <CardContent className="flex flex-wrap items-center gap-3">
                    <Badge variant="success">Completed</Badge>
                    <Badge variant="warning">Pending</Badge>
                    <Badge variant="error">Failed</Badge>
                    <Badge variant="info">Information</Badge>
                    <Badge variant="ml">Machine Learning</Badge>
                    <Badge variant="graph">Graph Analytics</Badge>
                    <Badge variant="ai">AI Assistant</Badge>
                    <Badge variant="experiment">Experiment</Badge>
                    <Badge variant="outline">Draft</Badge>
                  </CardContent>
                </Card>
              </Section>

              <Section
                title="Card Variants"
                description="Shared Card components for metrics, module summaries and supporting information."
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Model Accuracy</CardTitle>
                      <CardDescription>
                        Conventional machine learning performance
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-[32px] leading-[38px] font-semibold tabular-nums text-ink">
                        92.30%
                      </p>
                      <p className="mt-2 text-xs text-ink-muted">
                        Synthetic demonstration metric
                      </p>
                    </CardContent>
                    <CardFooter className="justify-between">
                      <Badge variant="success">Validated</Badge>
                      <span className="text-xs text-ink-muted">
                        Card / Default
                      </span>
                    </CardFooter>
                  </Card>

                  <Card size="sm">
                    <CardHeader>
                      <CardTitle>Patient Graph</CardTitle>
                      <CardDescription>
                        Patient similarity network overview
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-[32px] leading-[38px] font-semibold tabular-nums text-ink">
                        1,240
                      </p>
                      <p className="mt-2 text-xs text-ink-muted">
                        Illustrative graph nodes
                      </p>
                    </CardContent>
                    <CardFooter className="justify-between">
                      <Badge variant="graph">Graph Module</Badge>
                      <span className="text-xs text-ink-muted">
                        Card / Small
                      </span>
                    </CardFooter>
                  </Card>
                </div>
              </Section>

              <Section
                title="Dialog"
                description="Modal interaction for confirmation and focused user actions."
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Dialog Preview</CardTitle>
                    <CardDescription>
                      Test the shared dialog component and its overlay.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button onClick={() => setDialogOpen(true)}>
                      Open Dialog
                    </Button>
                  </CardContent>
                </Card>

                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Confirm Prediction</DialogTitle>
                      <DialogDescription>
                        This is an example confirmation dialog. Review the
                        action before proceeding.
                      </DialogDescription>
                    </DialogHeader>

                    <div className="rounded-md border border-border-subtle bg-surface-secondary p-4 text-sm text-ink-secondary">
                      Prediction will use the currently selected model
                      configuration.
                    </div>

                    <DialogFooter>
                      <Button
                        variant="outline"
                        onClick={() => setDialogOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button onClick={() => setDialogOpen(false)}>
                        Confirm
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </Section>

              <Section
                title="Tooltip"
                description="Contextual information displayed when users interact with supporting UI elements."
              >
                <Card>
                  <CardContent className="flex flex-wrap items-center gap-4">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="outline">Hover for Information</Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Additional information about this action.</p>
                      </TooltipContent>
                    </Tooltip>

                    <p className="text-sm text-ink-secondary">
                      Tooltips provide short explanations without adding
                      permanent visual clutter.
                    </p>
                  </CardContent>
                </Card>
              </Section>

              <Section
                title="Border Treatment"
                description="Standard surface and selection treatments used throughout the platform."
              >
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg border border-border-subtle bg-surface p-5">
                    <p className="font-medium text-ink">Standard Border</p>
                    <TokenValue>1px solid #E2E8F0</TokenValue>
                  </div>

                  <div className="rounded-lg border border-border-subtle bg-surface-secondary p-5">
                    <p className="font-medium text-ink">Secondary Surface</p>
                    <TokenValue>#F8FAFC</TokenValue>
                  </div>

                  <div className="rounded-lg border border-primary bg-primary-soft p-5">
                    <p className="font-medium text-on-primary-soft">
                      Selected State
                    </p>
                    <TokenValue>#2563EB</TokenValue>
                  </div>
                </div>
              </Section>
            </>
          )}

          {/* FOUNDATIONS */}
          {activeTab === "foundations" && (
            <>
              <Section
                title="Spacing Scale"
                description="A consistent 4px-based spacing system."
              >
                <div className="rounded-xl border border-border-subtle bg-surface p-6 shadow-card">
                  <div className="space-y-5">
                    {spacing.map((value) => (
                      <div
                        key={value}
                        className="grid grid-cols-[55px_1fr_55px] items-center gap-4"
                      >
                        <TokenValue>{value}px</TokenValue>
                        <div className="h-4 rounded-sm bg-primary-soft">
                          <div
                            className="h-4 rounded-sm bg-primary"
                            style={{ width: `${value * 2}px` }}
                          />
                        </div>
                        <TokenValue>{value / 4} units</TokenValue>
                      </div>
                    ))}
                  </div>
                </div>
              </Section>

              <Section
                title="Border Radius"
                description="Corner radius values used across the platform."
              >
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                  {radii.map(([name, value]) => (
                    <div
                      key={name}
                      className="rounded-lg border border-border-subtle bg-surface p-4"
                    >
                      <div
                        className="mb-4 h-16 border-2 border-primary bg-primary-soft"
                        style={{ borderRadius: value }}
                      />
                      <p className="text-sm font-medium text-ink">{name}</p>
                      <TokenValue>{value}</TokenValue>
                    </div>
                  ))}
                </div>
              </Section>

              <Section
                title="Elevation"
                description="Subtle depth without glassmorphism or decorative effects."
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-lg border border-border-subtle bg-surface p-5 shadow-card">
                    <p className="font-medium text-ink">Card Elevation</p>
                    <p className="mt-2 font-mono text-xs text-ink-muted">
                      0 1px 2px rgba(16, 36, 58, 0.04)
                    </p>
                  </div>
                  <div className="rounded-lg border border-border-subtle bg-surface p-5 shadow-overlay">
                    <p className="font-medium text-ink">Popover / Dialog</p>
                    <p className="mt-2 font-mono text-xs text-ink-muted">
                      0 8px 24px rgba(16, 36, 58, 0.08)
                    </p>
                  </div>
                </div>
              </Section>

              <Section
                title="Motion & Transitions"
                description="Short, restrained transitions for interface feedback."
              >
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    ["State Transition", "120ms", "ease-out"],
                    ["Enter Animation", "200ms", "cubic-bezier(0.2, 0, 0, 1)"],
                    ["Exit Animation", "150ms", "cubic-bezier(0.3, 0, 1, 1)"],
                  ].map(([name, duration, easing]) => (
                    <div
                      key={name}
                      className="rounded-lg border border-border-subtle bg-surface p-5"
                    >
                      <p className="font-medium text-ink">{name}</p>
                      <p className="mt-2 text-xl font-semibold tabular-nums text-ink">
                        {duration}
                      </p>
                      <p className="mt-2 break-all font-mono text-xs text-ink-muted">
                        {easing}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>
            </>
          )}

          {/* LAYOUT */}
          {activeTab === "layout" && (
            <>
              <Section
                title="Application Dimensions"
                description="Desktop layout reference from the original specification."
              >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    ["Sidebar", "248px"],
                    ["Collapsed Sidebar", "68px"],
                    ["Top Header", "60px"],
                    ["AI Assistant Panel", "380px"],
                  ].map(([name, value]) => (
                    <div
                      key={name}
                      className="rounded-lg border border-border-subtle bg-surface p-4"
                    >
                      <p className="text-xs text-ink-muted">{name}</p>
                      <p className="mt-2 text-xl font-semibold tabular-nums text-ink">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>

              <Section
                title="Desktop Workspace"
                description="Reference proportions for the main application shell."
              >
                <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-card">
                  <div className="flex h-10 items-center gap-2 border-b border-border-subtle bg-white px-4">
                    <div className="size-2 rounded-full bg-error" />
                    <div className="size-2 rounded-full bg-warning" />
                    <div className="size-2 rounded-full bg-success" />
                    <span className="ml-2 text-xs text-ink-muted">
                      Aayu Platform
                    </span>
                  </div>
                  <div className="flex min-h-64">
                    <div className="hidden w-1/5 shrink-0 space-y-3 bg-[#10243A] p-4 sm:block">
                      <div className="h-5 w-3/4 rounded bg-white/20" />
                      <div className="h-3 w-full rounded bg-white/10" />
                      <div className="h-3 w-4/5 rounded bg-white/10" />
                      <div className="h-3 w-3/4 rounded bg-white/10" />
                    </div>
                    <div className="flex-1 space-y-4 bg-main-bg p-4">
                      <div className="h-5 w-1/3 rounded bg-slate-300" />
                      <div className="grid grid-cols-2 gap-3">
                        <div className="h-16 rounded-lg border border-border-subtle bg-white" />
                        <div className="h-16 rounded-lg border border-border-subtle bg-white" />
                      </div>
                      <div className="h-24 rounded-lg border border-border-subtle bg-white" />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-ink-muted">
                  Illustrative layout only. The actual application shell is
                  implemented separately.
                </p>
              </Section>

              <Section
                title="Responsive Behavior"
                description="Expected behavior across desktop and smaller screens."
              >
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    {
                      name: "Desktop",
                      details:
                        "Fixed 248px sidebar, 60px header and optional 380px AI panel.",
                    },
                    {
                      name: "Collapsed Navigation",
                      details:
                        "Sidebar reduces to 68px while preserving navigation access.",
                    },
                    {
                      name: "Mobile",
                      details:
                        "Sidebar becomes a drawer, metric grids stack and tables scroll horizontally.",
                    },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="rounded-lg border border-border-subtle bg-surface p-5"
                    >
                      <h3 className="font-semibold text-ink">{item.name}</h3>
                      <p className="mt-2 text-sm leading-5 text-ink-secondary">
                        {item.details}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>
            </>
          )}
        </div>

        <footer className="border-t border-border-subtle pt-5 text-xs text-ink-muted">
          Aayu Design System · Based on the original Stitch specification
        </footer>
      </div>
    </main>
  );
}
