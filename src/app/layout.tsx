import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import { store } from "@/lib/store";
import "./globals.css";

// The site's one typeface, self-hosted by Next. It's a variable font, so every weight (including the logo's 900) is real.
const serif = Source_Serif_4({ subsets: ["latin"], display: "swap", variable: "--font-serif" });

export const metadata: Metadata = {
  // Pages set their own title (e.g. "Help") and the template adds the brand after it.
  title: { default: `${store.name} | Built for the work`, template: `%s | ${store.name}` },
  description: `${store.tagline} Drops monthly.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={serif.variable}>
      <body>{children}</body>
    </html>
  );
}
