import { PageHeader } from "@/components/PageHeader";
import { useHealth, useReadiness } from "@/hooks/useHealth";
import { Alert, Card, Descriptions, Spin, Typography } from "antd";

export function HomePage() {
  const health = useHealth();
  const readiness = useReadiness();

  return (
    <>
      <PageHeader
        title="首页"
        description="前后端分离脚手架已就绪。下方展示与 Knowlix API 的连通状态。"
      />
      <Card title="服务状态" style={{ marginBottom: 16 }}>
        {health.isLoading ? (
          <Spin />
        ) : health.isError ? (
          <Alert
            type="warning"
            showIcon
            message="无法连接后端"
            description="请确认 knowlix 已执行 knowlix serve，且 Vite 代理 /api 可用。"
          />
        ) : (
          <Descriptions column={1} size="small">
            <Descriptions.Item label="状态">{health.data?.status}</Descriptions.Item>
            <Descriptions.Item label="服务">{health.data?.service}</Descriptions.Item>
            <Descriptions.Item label="环境">{health.data?.env}</Descriptions.Item>
          </Descriptions>
        )}
      </Card>
      <Card title="就绪检查">
        {readiness.isLoading ? (
          <Spin />
        ) : readiness.isError ? (
          <Typography.Text type="secondary">跳过或后端未配置数据库</Typography.Text>
        ) : (
          <Descriptions column={1} size="small">
            <Descriptions.Item label="总状态">{readiness.data?.status}</Descriptions.Item>
            {Object.entries(readiness.data?.checks ?? {}).map(([k, v]) => (
              <Descriptions.Item key={k} label={k}>
                {v}
              </Descriptions.Item>
            ))}
          </Descriptions>
        )}
      </Card>
    </>
  );
}
