import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LKmeetings",
  description: "LKmeetings - Встречи",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body suppressHydrationWarning={true}>{children}</body>
    </html>
  );
}
