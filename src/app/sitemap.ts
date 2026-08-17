import type { MetadataRoute } from "next";

const base =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://0817doraamon.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/timeline", "/works", "/characters", "/gadgets", "/legacy"];
  return routes.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
}
