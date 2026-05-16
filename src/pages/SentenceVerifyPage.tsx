import { PageHeader } from "@/components/PageHeader";
import { useLearningSessionStore } from "@/stores/learningSession";
import { Alert, Button, Input, Space, Typography } from "antd";
import { useState } from "react";

export function SentenceVerifyPage() {
  const [sentence, setSentence] = useState("");
  const { subgraphNodes, pendingLexemeIds, markMastered } = useLearningSessionStore();
  const target = subgraphNodes.find((n) => pendingLexemeIds.includes(n.id));

  return (
    <>
      <PageHeader title="造句检验" description="键盘输入或录音上传（待后端转写接口）。" />
      {!target ? (
        <Alert type="warning" showIcon message="请先在「学习集」加载子图并保留待练词汇。" />
      ) : (
        <Typography.Paragraph>
          当前目标：<Typography.Text strong>{target.canonicalText}</Typography.Text>
        </Typography.Paragraph>
      )}
      <Input.TextArea
        rows={4}
        placeholder="用目标词造句…"
        value={sentence}
        onChange={(e) => setSentence(e.target.value)}
        style={{ marginBottom: 12 }}
      />
      <Space>
        <Button disabled>开始录音（待接 API）</Button>
        <Button
          type="primary"
          disabled={!target}
          onClick={() => target && markMastered(target.id)}
        >
          模拟通过
        </Button>
      </Space>
    </>
  );
}
