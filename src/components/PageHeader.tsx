import { Typography } from "antd";

type PageHeaderProps = {
  title: string;
  description?: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div style={{ marginBottom: 24 }}>
      <Typography.Title level={3} style={{ marginBottom: description ? 8 : 0 }}>
        {title}
      </Typography.Title>
      {description ? <Typography.Paragraph type="secondary">{description}</Typography.Paragraph> : null}
    </div>
  );
}
