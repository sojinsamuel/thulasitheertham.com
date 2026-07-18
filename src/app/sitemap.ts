import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://thulasitheerthamayurveda.com";
  const lastModified = new Date();

  const sections = [
    "",
    "#about",
    "#treatments",
    "#doctors",
    "#gallery",
    "#testimonials",
    "#news",
    "#contact",
    "#privacy-policy",
    "#terms",
  ];

  return sections.map((section) => ({
    url: `${base}/${section}`,
    lastModified,
    changeFrequency: section === "" ? ("weekly" as const) : ("monthly" as const),
    priority: section === "" ? 1 : 0.7,
  }));
}
