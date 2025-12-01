"use client";

import { Card, Skeleton, Button } from "antd";

export default function BookDetailClient({ book }) {
  if (!book) return <Skeleton active />;

  return (
    <Card
      title={book.title}
      style={{ maxWidth: 600, margin: "20px auto" }}
      cover={<img src={book.thumbnail} />}
    >
      <p>{book.description}</p>
      <p>Price: ${book.price}</p>
      <p>Category: {book.category}</p>

      <Button type="primary" href="/books">
        Back
      </Button>
    </Card>
  );
}
