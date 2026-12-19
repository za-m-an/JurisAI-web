import type { MetadataRoute } from "next";

const BASE_URL = "https://www.jurisai.consulting";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-20T00:00:00.000Z");
  const publicRoutes = [
    { path: "", priority: 1.0 },
    { path: "/login", priority: 0.7 },
    { path: "/register", priority: 0.7 },
    { path: "/privacy", priority: 0.5 },
    { path: "/terms", priority: 0.5 },
    { path: "/disclaimer", priority: 0.5 },
  ];

  return publicRoutes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
