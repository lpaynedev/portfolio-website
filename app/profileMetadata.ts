import type { Metadata } from "next";

const image = "/images/headshot2026.webp";

export function profileMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, type: "website", siteName: "Luke Payne",
      images: [{ url: image, alt: "Luke Payne, backend software engineer" }],
    },
    twitter: { card: "summary", title, description, images: [image] },
  };
}
