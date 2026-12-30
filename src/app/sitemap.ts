import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { localePath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/ielts", "/lpdp", "/about", "/contact"].flatMap((path) => {
    const id = site.url + path;
    const en = site.url + localePath("en", path);
    return [id, en].map((url) => ({ url, alternates: { languages: { id, en } } }));
  });
}
