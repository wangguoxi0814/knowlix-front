import { List, Tag, Typography } from "antd";

type LexemeListProps = {
  items: { id: string; canonicalText: string; occurrenceCount?: number }[];
  masteredIds?: string[];
};

export function LexemeList({ items, masteredIds = [] }: LexemeListProps) {
  return (
    <List
      bordered
      dataSource={items}
      locale={{ emptyText: "暂无词汇" }}
      renderItem={(item) => {
        const mastered = masteredIds.includes(item.id);
        return (
          <List.Item>
            <Typography.Text delete={mastered}>{item.canonicalText}</Typography.Text>
            {item.occurrenceCount != null ? (
              <Tag color="blue">×{item.occurrenceCount}</Tag>
            ) : null}
            {mastered ? <Tag color="green">已掌握</Tag> : null}
          </List.Item>
        );
      }}
    />
  );
}
