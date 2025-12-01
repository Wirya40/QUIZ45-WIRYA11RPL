"use client";

import { Card, Table, Button } from "antd";
import Link from "next/link";

export default function BooksClient({ initialBooks }) {
  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (text, book) => (
        <Link href={`/books/${book.id}`}>{text}</Link>
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price) => `$${price}`,
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
    },
    {
      title: "Action",
      key: "action",
      render: (_, book) => (
        <Link href={`/books/${book.id}`}>
          <Button type="primary">View</Button>
        </Link>
      ),
    },
  ];

  return (
    <Card title="Books List" style={{ marginTop: 20 }}>
      <Table
        dataSource={initialBooks}
        columns={columns}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />
    </Card>
  );
}
