import { BarChart } from "@/components/charts/BarChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { demoGraphAnalysis } from "@/lib/patient-graph-demo-data";

export function GraphConnectivityAnalysis() {
  const largestComponent = demoGraphAnalysis.components[0]?.patients ?? 0;
  const isolatedNodes = Number(
    demoGraphAnalysis.metrics.find((metric) => metric.label === "Isolated Nodes")
      ?.value ?? 0,
  );

  return (
    <section className="space-y-4" aria-labelledby="connectivity-heading">
      <h2
        id="connectivity-heading"
        className="text-lg font-semibold text-ink"
      >
        Graph Connectivity Analysis
      </h2>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
        <BarChart
          data={demoGraphAnalysis.components}
          xKey="component"
          series={[
            {
              dataKey: "patients",
              label: "Demo patient count",
              color: "var(--color-module-graph)",
            },
          ]}
          height={220}
          title="Connected Component Size"
          description="Illustrative component distribution (demo values)"
        />
        <Card>
          <CardHeader>
            <CardTitle>Connectivity Summary</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <ConnectivityValue
              label="Largest Connected Component"
              value={`${largestComponent.toLocaleString()} demo nodes`}
            />
            <ConnectivityValue
              label="Isolated Nodes"
              value={`${isolatedNodes.toLocaleString()} demo nodes`}
            />
            <ConnectivityValue
              label="Component Count"
              value={demoGraphAnalysis.metrics
                .find((metric) => metric.label === "Components")
                ?.value ?? "—"}
            />
            <p className="text-xs leading-4 text-ink-muted">
              These values are synthetic UI data, not a result of a graph
              connectivity calculation.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function ConnectivityValue({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-ink-muted">{label}</p>
      <p className="text-sm font-semibold tabular-nums text-ink">{value}</p>
    </div>
  );
}
