"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { GraphLearningSettingsDraft } from "@/types/patient-graph-workflow";

interface GraphLearningSettingsProps {
  value: GraphLearningSettingsDraft;
  onChange: (value: GraphLearningSettingsDraft) => void;
}

const splits = ["train", "validation", "test"] as const;

export function GraphLearningSettings({
  value,
  onChange,
}: GraphLearningSettingsProps) {
  const total = splits.reduce(
    (sum, split) => sum + Number(value.splits[split]),
    0,
  );
  const setSplit = (split: (typeof splits)[number], nextValue: string) => {
    onChange({
      ...value,
      splits: { ...value.splits, [split]: nextValue },
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Graph Learning Configuration</CardTitle>
        <p className="text-xs text-ink-muted">
          Configure label splits independently from graph feature construction.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="learning-strategy">Learning Strategy</Label>
            <Select
              value={value.strategy}
              onValueChange={(strategy) => {
                if (
                  strategy === "transductive" ||
                  strategy === "inductive"
                ) {
                  onChange({ ...value, strategy });
                }
              }}
            >
              <SelectTrigger id="learning-strategy" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="transductive">
                  Transductive Node Classification
                </SelectItem>
                <SelectItem value="inductive">
                  Inductive Node Classification
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="graph-random-seed">Random Seed</Label>
            <Input
              id="graph-random-seed"
              type="number"
              min={0}
              max={4294967295}
              step={1}
              value={value.randomSeed}
              onChange={(event) =>
                onChange({ ...value, randomSeed: event.target.value })
              }
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {splits.map((split) => (
            <div key={split} className="space-y-2">
              <Label htmlFor={`${split}-percentage`}>
                {split[0].toUpperCase() + split.slice(1)} Split (%)
              </Label>
              <Input
                id={`${split}-percentage`}
                type="number"
                min={1}
                max={98}
                step={1}
                value={value.splits[split]}
                onChange={(event) => setSplit(split, event.target.value)}
              />
            </div>
          ))}
        </div>
        <p className={`text-xs ${total === 100 ? "text-ink-muted" : "text-error"}`}>
          Split total: {Number.isFinite(total) ? total : "—"}%. Each split must
          be positive and the total must equal 100%.
        </p>

        <div className="rounded-md border border-module-graph/20 bg-module-graph-soft p-3 text-xs leading-4 text-on-module-graph-soft">
          {value.strategy === "transductive" ? (
            <p>
              Transductive learning uses a shared graph while held-out labels
              remain unavailable to training loss.
            </p>
          ) : (
            <p>
              Inductive learning splits patients before constructing the
              reference graph and connects held-out patients using features
              only.
            </p>
          )}
          <p className="mt-1 font-medium">
            Split enforcement and reproducible graph construction are
            demonstration settings only.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
