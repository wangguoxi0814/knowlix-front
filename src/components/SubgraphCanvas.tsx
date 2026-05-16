import "@xyflow/react/dist/style.css";

import { Background, Controls, MiniMap, ReactFlow, type Edge, type Node } from "@xyflow/react";
import { useMemo } from "react";

import styles from "./SubgraphCanvas.module.css";

export type SubgraphCanvasProps = {
  nodes: { id: string; label: string }[];
  edges?: { id: string; source: string; target: string }[];
  masteredIds?: string[];
};

export function SubgraphCanvas({ nodes, edges = [], masteredIds = [] }: SubgraphCanvasProps) {
  const flowNodes: Node[] = useMemo(
    () =>
      nodes.map((n, index) => ({
        id: n.id,
        data: { label: n.label },
        position: { x: (index % 4) * 180, y: Math.floor(index / 4) * 100 },
        className: masteredIds.includes(n.id) ? styles.masteredNode : undefined,
      })),
    [nodes, masteredIds],
  );

  const flowEdges: Edge[] = useMemo(
    () =>
      edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
      })),
    [edges],
  );

  if (nodes.length === 0) {
    return <div className={styles.empty}>暂无子图数据，请在学习集页生成或等待后端接口。</div>;
  }

  return (
    <div className={styles.canvas}>
      <ReactFlow nodes={flowNodes} edges={flowEdges} fitView nodesDraggable nodesConnectable={false}>
        <Background />
        <MiniMap />
        <Controls />
      </ReactFlow>
    </div>
  );
}
