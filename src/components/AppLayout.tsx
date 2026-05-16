import {
  BookOutlined,
  EditOutlined,
  FormOutlined,
  HomeOutlined,
  NodeIndexOutlined,
  ReadOutlined,
} from "@ant-design/icons";
import { Layout, Menu, Typography } from "antd";
import type { MenuProps } from "antd";
import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";

const { Header, Sider, Content } = Layout;

const menuItems: MenuProps["items"] = [
  { key: "/", icon: <HomeOutlined />, label: <Link to="/">首页</Link> },
  { key: "/ingest", icon: <EditOutlined />, label: <Link to="/ingest">录入</Link> },
  { key: "/learn", icon: <BookOutlined />, label: <Link to="/learn">学习集</Link> },
  {
    key: "verify",
    icon: <FormOutlined />,
    label: "检验",
    children: [
      { key: "/verify/sentence", label: <Link to="/verify/sentence">造句</Link> },
      { key: "/verify/quiz", label: <Link to="/verify/quiz">出题</Link> },
    ],
  },
  { key: "/graph", icon: <NodeIndexOutlined />, label: <Link to="/graph">总图</Link> },
];

type AppLayoutProps = {
  children: React.ReactNode;
};

export function AppLayout({ children }: AppLayoutProps) {
  const location = useLocation();
  const selectedKeys = useMemo(() => [location.pathname], [location.pathname]);
  const openKeys = useMemo(
    () => (location.pathname.startsWith("/verify") ? ["verify"] : []),
    [location.pathname],
  );

  return (
    <Layout style={{ minHeight: "100%" }}>
      <Sider breakpoint="lg" collapsedWidth={0} theme="light" width={220}>
        <div style={{ padding: "16px", display: "flex", alignItems: "center", gap: 8 }}>
          <ReadOutlined style={{ fontSize: 22, color: "#1677ff" }} />
          <Typography.Title level={5} style={{ margin: 0 }}>
            Knowlix
          </Typography.Title>
        </div>
        <Menu mode="inline" selectedKeys={selectedKeys} defaultOpenKeys={openKeys} items={menuItems} />
      </Sider>
      <Layout>
        <Header
          style={{
            background: "#fff",
            padding: "0 24px",
            borderBottom: "1px solid #f0f0f0",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Typography.Text type="secondary">词汇知识图谱 · 学习检验</Typography.Text>
        </Header>
        <Content style={{ margin: 24, padding: 24, background: "#fff", borderRadius: 8, minHeight: 360 }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
