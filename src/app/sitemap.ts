import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const routes: { route: string; changeFrequency: "weekly" | "monthly" | "daily"; priority: number }[] = [
  { route: "", changeFrequency: "weekly", priority: 1 },
  { route: "/academics", changeFrequency: "monthly", priority: 0.9 },
  { route: "/faculty", changeFrequency: "monthly", priority: 0.7 },
  { route: "/admissions", changeFrequency: "monthly", priority: 0.8 },
  { route: "/contact", changeFrequency: "monthly", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ route, changeFrequency, priority }) => ({
    url: `${SITE.url}${route}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
