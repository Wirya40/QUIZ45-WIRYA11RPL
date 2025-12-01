import "./globals.css";
import { AppProvider } from "../context/AppContext";
import AppLayout from "../components/Layout";

export const metadata = { title: "Books App" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <AppLayout>{children}</AppLayout>
        </AppProvider>
      </body>
    </html>
  );
}
