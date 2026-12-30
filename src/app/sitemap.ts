import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/ankaa-ielts", "/ankaa-lpdp", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
