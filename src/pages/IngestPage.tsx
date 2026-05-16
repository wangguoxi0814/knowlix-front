import { PageHeader } from "@/components/PageHeader";
import { Alert, Button, Form, Input, Radio, Space } from "antd";

type IngestForm = {
  text: string;
  kind: "word" | "phrase";
};

export function IngestPage() {
  const [form] = Form.useForm<IngestForm>();

  return (
    <>
      <PageHeader title="词汇录入" description="提交单词或词组；合并预览与写入待后端业务 API。" />
      <Alert
        type="info"
        showIcon
        message="占位页"
        description="接入 POST /lexemes 后，此处展示相似合并预览与 occurrence 计数。"
        style={{ marginBottom: 16 }}
      />
      <Form
        form={form}
        layout="vertical"
        initialValues={{ kind: "word" }}
        onFinish={(values) => {
          console.info("ingest draft", values);
        }}
      >
        <Form.Item name="kind" label="类型" rules={[{ required: true }]}>
          <Radio.Group>
            <Radio value="word">单词</Radio>
            <Radio value="phrase">词组</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item name="text" label="文本" rules={[{ required: true, whitespace: true }]}>
          <Input placeholder="输入单词或词组" />
        </Form.Item>
        <Space>
          <Button type="primary" htmlType="submit">
            提交（预览）
          </Button>
          <Button onClick={() => form.resetFields()}>重置</Button>
        </Space>
      </Form>
    </>
  );
}
