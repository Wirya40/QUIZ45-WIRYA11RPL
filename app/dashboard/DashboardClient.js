"use client";

import { Card, Descriptions } from "antd";
import { useEffect, useState } from "react";

export default function DashboardClient() {
  const [totalBooks, setTotalBooks] = useState(0);

  useEffect(() => {
    async function fetchTotal() {
      const res = await fetch("/api/books");
      const data = await res.json();
      setTotalBooks(data.length);
    }
    fetchTotal();
  }, []);

  return (
    <Card title="Dashboard" style={{ marginTop: 20 }}>
      <Descriptions bordered column={1}>
        <Descriptions.Item label="Total Books">
          {totalBooks}
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );
}
