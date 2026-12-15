interface GraphNeighbourhoodPreviewProps {
  neighbourCount: number;
  similarityLabel: string;
}

interface PreviewNode {
  id: string;
  x: number;
  y: number;
}

const PREVIEW_NODE_COUNT = 12;
const CENTER = { x: 200, y: 130 };

function createPreviewNodes(): PreviewNode[] {
  return Array.from({ length: PREVIEW_NODE_COUNT - 1 }, (_, index) => {
    const angle =
      (index / (PREVIEW_NODE_COUNT - 1)) * Math.PI * 2 - Math.PI / 2;
    const radius = index % 2 === 0 ? 98 : 74;

    return {
      id: `preview-node-${index}`,
      x: CENTER.x + Math.cos(angle) * radius,
      y: CENTER.y + Math.sin(angle) * radius,
    };
  });
}

const previewNodes = createPreviewNodes();

const previewEdges = previewNodes.flatMap((node, index) => {
  const nextNode = previewNodes[(index + 1) % previewNodes.length];
  const chordNode = previewNodes[(index + 3) % previewNodes.length];

  return [
    { id: `hub-${node.id}`, from: CENTER, to: node },
    { id: `ring-${node.id}`, from: node, to: nextNode },
    ...(index % 4 === 0
      ? [{ id: `chord-${node.id}`, from: node, to: chordNode }]
      : []),
  ];
});

export function GraphNeighbourhoodPreview({
  neighbourCount,
  similarityLabel,
}: GraphNeighbourhoodPreviewProps) {
  return (
    <svg
      viewBox="0 0 400 260"
      role="img"
      aria-label={`Sampled neighbourhood preview using ${similarityLabel} similarity with ${neighbourCount} neighbours`}
      className="h-full w-full"
    >
      <g className="stroke-border-subtle">
        {previewEdges.map((edge) => (
          <line
            key={edge.id}
            x1={edge.from.x}
            y1={edge.from.y}
            x2={edge.to.x}
            y2={edge.to.y}
            strokeWidth={1}
          />
        ))}
      </g>

      {previewNodes.map((node) => (
        <circle
          key={node.id}
          cx={node.x}
          cy={node.y}
          r={7}
          strokeWidth={2}
          className="fill-module-graph/60 stroke-surface"
        />
      ))}

      <circle
        cx={CENTER.x}
        cy={CENTER.y}
        r={22}
        strokeWidth={2}
        strokeDasharray="4 4"
        className="fill-none stroke-module-graph/30"
      />

      <circle
        cx={CENTER.x}
        cy={CENTER.y}
        r={14}
        strokeWidth={3}
        className="fill-module-graph stroke-surface"
      />
    </svg>
  );
}
