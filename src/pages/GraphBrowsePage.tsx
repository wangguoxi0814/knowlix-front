import { PageHeader } from "@/components/PageHeader";
import { SubgraphCanvas } from "@/components/SubgraphCanvas";
import { Alert } from "antd";

export function GraphBrowsePage() {
  return (
    <>
      <PageHeader title="总图浏览" description="P1：只读展示总词汇图谱，接入搜索与缩放。" />
      <Alert type="info" showIcon message="占位页" description="总图数据量大，默认仍通过子图学习集进入检验。" />
      <SubgraphCanvas nodes={[]} />
    </>
  );
}
