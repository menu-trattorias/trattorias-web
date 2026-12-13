import type { MetadataRoute } from "next";
import { site } from "@/data/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/tranquil/",
    "/restaurant/",
    "/holiday-home/",
    "/best-stays-in-varkala/",
    "/budget-stays-in-varkala/",
    "/homestay-vs-resort-in-varkala/",
    "/contact/",
  ].map((p) => ({
    url: site.url + p,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p === "/contact/" ? 0.7 : 0.9,
  }));
}
