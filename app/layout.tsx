import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "مسار - Masar",
  description: "مسار للرحلات والحجوزات",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
