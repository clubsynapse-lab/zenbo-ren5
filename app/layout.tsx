import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "全ぼ連 | おひとり様のための実践型コミュニティサロン",
  description:
    "40代・50代のおひとり様が人生を再設計する実践型コミュニティ。セカンドキャリア・人間関係・生き方を一緒につくりましょう。",
  openGraph: {
    title: "全ぼ連 | おひとり様のための実践型コミュニティサロン",
    description:
      "40代・50代のおひとり様が人生を再設計する実践型コミュニティ。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
