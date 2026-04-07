import { readFileSync } from "fs";
import { join } from "path";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ioncojocari.dev";

  const { projects } = JSON.parse(
    readFileSync(join(process.cwd(), "public", "data", "portfolio.json"), "utf-8")
  );

  const projectUrls = projects.map((p: { slug: string }) => ({
    url: `${base}/portfolio/${p.slug}`,
    changeFrequency: "monthly" as const,
  }));

  return [
    { url: base, changeFrequency: "monthly" },
    ...projectUrls,
  ];
}
