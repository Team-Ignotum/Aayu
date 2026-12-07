import { PatientSimilarityGraph } from "@/components/patient-graph/PatientSimilarityGraph";
import { patientGraphData } from "@/components/patient-graph/mock-data";

export default function PatientGraphDemoPage() {
  return (
    <main className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink">
          Patient Similarity Explorer
        </h1>

        <p className="mt-1 text-sm text-ink-secondary">
          Interactive exploration of synthetic patient relationships.
        </p>
      </div>

      <PatientSimilarityGraph data={patientGraphData} />

      <p className="text-xs text-ink-muted">
        Demonstration only. All patient records and similarity relationships are
        synthetic and do not represent real patients.
      </p>
    </main>
  );
}
