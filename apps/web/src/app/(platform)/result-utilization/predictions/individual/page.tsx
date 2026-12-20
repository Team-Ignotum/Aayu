"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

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

interface PatientInputs {
  age: string;
  systolicBp: string;
  cholesterol: string;
  maxHeartRate: string;
  bmi: string;
  chestPainType: string;
  smokingStatus: string;
  exerciseAngina: string;
  restingEcg: string;
}

const sampleCase: PatientInputs = {
  age: "58",
  systolicBp: "146",
  cholesterol: "242",
  maxHeartRate: "132",
  bmi: "28.4",
  chestPainType: "Typical Angina",
  smokingStatus: "Former Smoker",
  exerciseAngina: "Yes",
  restingEcg: "ST-T Wave Abnormality",
};

const blankCase: PatientInputs = {
  age: "",
  systolicBp: "",
  cholesterol: "",
  maxHeartRate: "",
  bmi: "",
  chestPainType: "",
  smokingStatus: "",
  exerciseAngina: "",
  restingEcg: "",
};

const neighbours = [
  { id: "P-0412", age: "Age 59, BP 148", similarity: "Sim 0.94", outcome: "Positive" },
  { id: "P-1184", age: "Age 56, BP 144", similarity: "Sim 0.91", outcome: "Positive" },
  { id: "P-0893", age: "Age 61, BP 140", similarity: "Sim 0.88", outcome: "Negative" },
];

export default function IndividualPredictionPage() {
  const [model, setModel] = useState("GCN v1.0 (EXP-003)");
  const [patient, setPatient] = useState<PatientInputs>(sampleCase);
  const [previewMessage, setPreviewMessage] = useState("");

  function updateField<Key extends keyof PatientInputs>(key: Key, value: PatientInputs[Key]) {
    setPatient((current) => ({ ...current, [key]: value }));
    setPreviewMessage("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreviewMessage(
      "Demo preview shown. This uses fixed synthetic output and does not run model inference.",
    );
  }

  function resetForm() {
    setPatient(blankCase);
    setPreviewMessage("");
  }

  return (
    <main className="min-h-[calc(100dvh-48px)] bg-main-bg">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 p-4 sm:p-6 lg:p-8">
        <header>
          <h1 className="text-[28px] leading-[34px] font-semibold text-ink">
            Individual Prediction
          </h1>
          <p className="mt-1 text-sm leading-5 text-ink-secondary">
            Enter patient lifestyle and symptom attributes to generate a
            research-support score.
          </p>
        </header>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="active-model" className="text-xs font-medium text-ink-secondary">
            Active Model
          </label>
          <Select value={model} onValueChange={setModel}>
            <SelectTrigger id="active-model" className="h-9 w-full text-xs sm:w-72">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="GCN v1.0 (EXP-003)">GCN v1.0 (EXP-003 · Recall 88.4%)</SelectItem>
              <SelectItem value="GraphSAGE v1.0 (EXP-004)">GraphSAGE v1.0 (EXP-004 · Recall 87.9%)</SelectItem>
              <SelectItem value="Random Forest v1.0 (EXP-001)">Random Forest v1.0 (EXP-001 · Recall 86.5%)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div
          role="note"
          className="flex items-center gap-3 rounded-lg border border-info/30 bg-info-soft px-3 py-3 text-xs leading-4 text-on-info-soft"
        >
          <ShieldCheck size={16} className="shrink-0" aria-hidden="true" />
          <p>Research and decision-support output. Not a medical diagnosis. Synthetic demonstration only.</p>
        </div>

        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(320px,0.9fr)]">
          <Card className="gap-4 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[15px] leading-[22px] font-semibold text-ink">
                Patient Feature Inputs (9 Selected Predictors)
              </h2>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-primary"
                onClick={() => {
                  setPatient(sampleCase);
                  setPreviewMessage("");
                }}
              >
                Load Sample Case (P-0001)
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid gap-x-3 gap-y-2.5 sm:grid-cols-2">
                <label className="flex flex-col gap-1">
                  <span className="text-xs leading-4 text-ink-secondary">Age (years)</span>
                  <Input type="number" min="18" max="120" value={patient.age} onChange={(event) => updateField("age", event.target.value)} />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs leading-4 text-ink-secondary">Systolic BP (mmHg)</span>
                  <Input type="number" min="50" max="300" value={patient.systolicBp} onChange={(event) => updateField("systolicBp", event.target.value)} />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs leading-4 text-ink-secondary">Total Cholesterol (mg/dL)</span>
                  <Input type="number" min="50" max="800" value={patient.cholesterol} onChange={(event) => updateField("cholesterol", event.target.value)} />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs leading-4 text-ink-secondary">Max Heart Rate (bpm)</span>
                  <Input type="number" min="30" max="250" value={patient.maxHeartRate} onChange={(event) => updateField("maxHeartRate", event.target.value)} />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs leading-4 text-ink-secondary">BMI (kg/m²)</span>
                  <Input type="number" min="10" max="100" step="0.1" value={patient.bmi} onChange={(event) => updateField("bmi", event.target.value)} />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs leading-4 text-ink-secondary">Chest Pain Type</span>
                  <Select value={patient.chestPainType} onValueChange={(value) => updateField("chestPainType", value)}>
                    <SelectTrigger className="h-9 text-xs" aria-label="Chest Pain Type"><SelectValue placeholder="Select chest pain type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Typical Angina">Typical Angina</SelectItem>
                      <SelectItem value="Atypical Angina">Atypical Angina</SelectItem>
                      <SelectItem value="Non-anginal Pain">Non-anginal Pain</SelectItem>
                      <SelectItem value="Asymptomatic">Asymptomatic</SelectItem>
                    </SelectContent>
                  </Select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs leading-4 text-ink-secondary">Smoking Status</span>
                  <Select value={patient.smokingStatus} onValueChange={(value) => updateField("smokingStatus", value)}>
                    <SelectTrigger className="h-9 text-xs" aria-label="Smoking Status"><SelectValue placeholder="Select smoking status" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Never Smoked">Never Smoked</SelectItem>
                      <SelectItem value="Former Smoker">Former Smoker</SelectItem>
                      <SelectItem value="Current Smoker">Current Smoker</SelectItem>
                    </SelectContent>
                  </Select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs leading-4 text-ink-secondary">Exercise-Induced Angina</span>
                  <Select value={patient.exerciseAngina} onValueChange={(value) => updateField("exerciseAngina", value)}>
                    <SelectTrigger className="h-9 text-xs" aria-label="Exercise-Induced Angina"><SelectValue placeholder="Select yes or no" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yes">Yes</SelectItem>
                      <SelectItem value="No">No</SelectItem>
                    </SelectContent>
                  </Select>
                </label>
                <label className="flex flex-col gap-1 sm:col-span-2">
                  <span className="text-xs leading-4 text-ink-secondary">Resting ECG Finding</span>
                  <Select value={patient.restingEcg} onValueChange={(value) => updateField("restingEcg", value)}>
                    <SelectTrigger className="h-9 text-xs" aria-label="Resting ECG Finding"><SelectValue placeholder="Select ECG finding" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Normal">Normal</SelectItem>
                      <SelectItem value="ST-T Wave Abnormality">ST-T Wave Abnormality</SelectItem>
                      <SelectItem value="Left Ventricular Hypertrophy">Left Ventricular Hypertrophy</SelectItem>
                    </SelectContent>
                  </Select>
                </label>
              </div>

              <div className="flex flex-wrap justify-end gap-2">
                <Button type="button" variant="outline" onClick={resetForm}>Reset</Button>
                <Button type="submit">Generate Prediction</Button>
              </div>
              {previewMessage && (
                <p role="status" className="text-xs leading-4 text-ink-muted">
                  {previewMessage}
                </p>
              )}
            </form>
          </Card>

          <div className="flex flex-col gap-4">
            <Card className="gap-3 p-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[15px] leading-[22px] font-semibold text-ink">Prediction Output</h2>
                <Badge variant={model.startsWith("GCN") || model.startsWith("GraphSAGE") ? "graph" : "ml"}>
                  {model.split(" (")[0]}
                </Badge>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-lg border border-primary/20 bg-primary-soft p-3">
                <div>
                  <p className="text-xs leading-4 text-on-primary-soft">Predicted Classification</p>
                  <p className="mt-1 text-sm font-semibold text-primary">IHD Positive Class</p>
                </div>
                <div className="text-right">
                  <p className="text-xs leading-4 text-on-primary-soft">Model Probability</p>
                  <p className="text-[28px] leading-[34px] font-semibold tabular-nums text-primary">0.78</p>
                </div>
              </div>
              <p className="text-xs leading-4 text-ink-secondary">
                Key contributing inputs: <span className="font-semibold text-ink">Exercise-induced angina (Yes)</span>,{" "}
                <span className="font-semibold text-ink">Systolic BP (146 mmHg)</span>, and{" "}
                <span className="font-semibold text-ink">Typical angina</span>.
              </p>
              <p className="text-xs leading-4 text-ink-muted">Illustrative synthetic preview for sample case P-0001.</p>
            </Card>

            <Card className="gap-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[15px] leading-[22px] font-semibold text-ink">Graph Cohort Neighbours (k = 8)</h2>
                <Button variant="ghost" size="sm" className="shrink-0 text-primary" asChild>
                  <Link href="/predictive-intelligence/patient-graph">Open in Graph</Link>
                </Button>
              </div>
              <p className="text-xs leading-4 text-ink-muted">
                Top 3 most similar synthetic cohort records connected during GCN message passing.
              </p>
              <ul>
                {neighbours.map((neighbour) => (
                  <li key={neighbour.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-2 border-b border-border-subtle py-2 text-xs last:border-b-0">
                    <span className="font-mono text-ink">{neighbour.id}</span>
                    <span className="text-ink-secondary">{neighbour.age}</span>
                    <span className={neighbour.outcome === "Positive" ? "text-module-graph" : "text-ink-secondary"}>
                      {neighbour.similarity} · {neighbour.outcome}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
