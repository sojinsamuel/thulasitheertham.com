import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://thulasitheerthamayurveda.com";
  const lastModified = new Date();

  return [
    { url: `${base}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/legal`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/#about`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/#treatments`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/#doctors`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/#gallery`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/#testimonials`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/#news`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/#contact`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
