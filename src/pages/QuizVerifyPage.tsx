import { LexemeList } from "@/components/LexemeList";
import { PageHeader } from "@/components/PageHeader";
import { useLearningSessionStore } from "@/stores/learningSession";
import { Alert, Button, Card, Radio, Space } from "antd";
import { useState } from "react";

export function QuizVerifyPage() {
  const { subgraphNodes, masteredLexemeIds, markMastered } = useLearningSessionStore();
  const [answer, setAnswer] = useState<string>();
  const first = subgraphNodes[0];

  return (
    <>
      <PageHeader title="系统出题" description="根据子图生成题目；已掌握项显示删除线。" />
      {subgraphNodes.length === 0 ? (
        <Alert type="warning" showIcon message="请先在「学习集」加载子图。" />
      ) : (
        <>
          <Card title="演示题" style={{ marginBottom: 16 }}>
            <p>与「{first?.canonicalText}」搭配正确的是？</p>
            <Radio.Group onChange={(e) => setAnswer(e.target.value)} value={answer}>
              <Space direction="vertical">
                <Radio value="a">take off</Radio>
                <Radio value="b">look up</Radio>
                <Radio value="c">give in</Radio>
              </Space>
            </Radio.Group>
            <div style={{ marginTop: 16 }}>
              <Button type="primary" onClick={() => first && markMastered(first.id)}>
                提交（模拟正确）
              </Button>
            </div>
          </Card>
          <LexemeList items={subgraphNodes} masteredIds={masteredLexemeIds} />
        </>
      )}
    </>
  );
}
