import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://rahulkumar.dev", lastModified: new Date() },
    { url: "https://rahulkumar.dev/projects/nexora", lastModified: new Date() },
    { url: "https://rahulkumar.dev/projects/rag-bot", lastModified: new Date() },
    { url: "https://rahulkumar.dev/projects/research-agent", lastModified: new Date() },
    { url: "https://rahulkumar.dev/projects/bibliographia", lastModified: new Date() },
    { url: "https://rahulkumar.dev/projects/she-can", lastModified: new Date() },
  ];
}
