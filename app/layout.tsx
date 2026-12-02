import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Yard Year: a year-round plan for your lawn";
const description =
  "Yard Year uses photos and a satellite view of your yard to tell you what to do each month: when to feed, how much, what to watch for, and which local rules apply. Florida beta coming soon.";

export const metadata: Metadata = {
  metadataBase: new URL("https://yardyear.com"),
  title,
  description,
  openGraph: { title, description, url: "https://yardyear.com", siteName: "Yard Year", type: "website" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#1d5631", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=Source+Sans+3:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
