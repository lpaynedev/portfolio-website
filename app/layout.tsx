import "./globals.css";
import "./studio.css";
import type { Metadata } from "next";

const portfolioDescription =
  "Python and TypeScript software, independent research in local AI systems, and published evaluations of model tool use.";
const portfolioSocialImage = "/images/headshot2026.webp";

export const metadata: Metadata = {
  metadataBase: new URL("https://lukepayne.web.app"),
  title: "Luke Payne | Software Engineer | Applied AI & LLM Evaluation",
  description: portfolioDescription,
  openGraph: {
    title: "Luke Payne | Software Engineer | Applied AI & LLM Evaluation",
    description: portfolioDescription,
    type: "website",
    siteName: "Luke Payne Portfolio",
    images: [
      {
        url: portfolioSocialImage,
        alt: "Luke Payne, AI and full-stack software engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luke Payne | Software Engineer | Applied AI & LLM Evaluation",
    description: portfolioDescription,
    images: [portfolioSocialImage],
  },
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
