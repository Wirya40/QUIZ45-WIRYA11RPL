"use client";
import React from "react";
import { Layout, Menu, Switch } from "antd";
import Link from "next/link";
import { useAppContext } from "../context/AppContext";

export default function AppLayout({ children }) {
  const { theme, setTheme } = useAppContext();

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Layout.Sider theme={theme} collapsible>
        <div style={{ color: theme === "dark" ? "#fff" : "#000", padding: 16, fontWeight: 700 }}>
          Books App
        </div>
        <Menu
  theme={theme}
  mode="inline"
  selectable={false}
  items={[
    {
      key: "dashboard",
      label: <Link href="/dashboard">Dashboard</Link>,
    },
    {
      key: "books",
      label: <Link href="/books">Books</Link>,
    },
  ]}
/>


        <div style={{ padding: 16 }}>
          Theme{" "}
          <Switch
            checked={theme === "dark"}
            onChange={() => setTheme(theme === "light" ? "dark" : "light")}
          />
        </div>
      </Layout.Sider>

      <Layout.Content style={{ padding: 24 }}>{children}</Layout.Content>
    </Layout>
  );
}
