import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RD | Built for the work",
  description: "Training apparel built for the work. Drops monthly.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
