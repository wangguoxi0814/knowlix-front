import { LexemeList } from "@/components/LexemeList";
import { PageHeader } from "@/components/PageHeader";
import { SubgraphCanvas } from "@/components/SubgraphCanvas";
import { useLearningSessionStore } from "@/stores/learningSession";
import { Button, Space } from "antd";

const DEMO_NODES = [
  { id: "demo-1", canonicalText: "abandon", occurrenceCount: 3 },
  { id: "demo-2", canonicalText: "take off", occurrenceCount: 2 },
  { id: "demo-3", canonicalText: "run into", occurrenceCount: 1 },
];

export function LearningPage() {
  const { subgraphNodes, masteredLexemeIds, setSubgraph, resetSession } = useLearningSessionStore();

  const loadDemo = () => setSubgraph(DEMO_NODES);

  const canvasNodes = subgraphNodes.map((n) => ({ id: n.id, label: n.canonicalText }));
  const demoEdges =
    subgraphNodes.length >= 2
      ? [{ id: "e1", source: subgraphNodes[0].id, target: subgraphNodes[1].id }]
      : [];

  return (
    <>
      <PageHeader
        title="最小学习集"
        description="子图约 10～20 项；接入 API 后替换演示数据。支持 React Flow 预览。"
      />
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={loadDemo}>
          加载演示子图
        </Button>
        <Button onClick={resetSession}>清空会话</Button>
      </Space>
      <SubgraphCanvas nodes={canvasNodes} edges={demoEdges} masteredIds={masteredLexemeIds} />
      <div style={{ marginTop: 24 }}>
        <LexemeList items={subgraphNodes} masteredIds={masteredLexemeIds} />
      </div>
    </>
  );
}
