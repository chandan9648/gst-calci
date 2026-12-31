import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "GST Calci | Smart GST Calculator",
  description:
    "Calculate GST quickly with inclusive, exclusive, CGST, SGST and IGST breakdowns.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
