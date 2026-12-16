import "./globals.css";
import "./studio.css";
import "./engineering.css";
import type { Metadata } from "next";

const title = "Luke Payne | Backend Software Engineer | Python & TypeScript";
const description = "Virginia-based software engineer building Python APIs and TypeScript products. Explore my work at ADNET and Verint, independent projects and LLM evaluations.";
const image = "/images/headshot2026.webp";

export const metadata: Metadata = {
  metadataBase: new URL("https://lukepayne.web.app"),
  title, description,
  openGraph: { title, description, type: "website", siteName: "Luke Payne",
    images: [{ url: image, alt: "Luke Payne, backend software engineer" }],
  },
  twitter: { card: "summary", title, description, images: [image] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
