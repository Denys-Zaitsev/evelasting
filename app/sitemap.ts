import type { MetadataRoute } from "next";
import { releases } from "@/app/components/Music/releases";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-09-18");
  const releasePages: MetadataRoute.Sitemap = releases.map((release) => ({
    url: `${siteConfig.url}/music/${release.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
    images: [
      release.cover.startsWith("http")
        ? release.cover
        : `${siteConfig.url}${encodeURI(release.cover)}`,
    ],
  }));

  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${siteConfig.url}/og/evelasting-og.jpg`],
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${siteConfig.url}/about/denys-zaitsev.webp`],
    },
    {
      url: `${siteConfig.url}/music`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${siteConfig.url}/og/evelasting-og.jpg`],
    },
    {
      url: `${siteConfig.url}/links`,
      lastModified: new Date("2026-12-26"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/listen/i-never-died`,
      lastModified: new Date("2026-12-26"),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${siteConfig.url}/smartlinks/i-never-died.jpg`],
    },
    {
      url: `${siteConfig.url}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    ...releasePages,
  ];
}
