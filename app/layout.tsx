import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SportMind AI | Klasifikasi Cabang Olahraga",
  description:
    "Website data mining untuk klasifikasi cabang olahraga atlet menggunakan metode Naive Bayes."
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070817"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
