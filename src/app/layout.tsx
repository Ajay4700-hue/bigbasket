import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "bigBasket  | 10 mintutes grocery App",
  description: "10 mintutes grocery App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body>{children}</body>
    </html>
  );
}
