import type { MetadataRoute } from "next";
import { projects } from "./data/portfolio";
import { getIdeasArchivePublications, getPublishedLabPublications } from "../lib/lab/publications";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = "https://lukepayne.web.app";
  const paths = [
    "/", "/about/", "/contact/", "/resume/", "/projects/", "/lab/", "/lab/evolutionary-coding-part-2/", "/ideas/",
    ...projects.map((project) => `/projects/${project.id}/`),
    ...getPublishedLabPublications().map((post) => `/lab/${post.metadata.slug}/`),
    ...getIdeasArchivePublications().map((post) => post.href.replace(/\/$/, "") + "/"),
  ];

  return Array.from(new Set(paths)).map((path) => ({ url: new URL(path, origin).href }));
}
