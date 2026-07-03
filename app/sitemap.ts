import { MetadataRoute } from "next";

const siteUrl = "https://royalstayhotel.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/rooms", "/restaurant", "/gallery", "/contact", "/booking"];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
