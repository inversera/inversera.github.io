import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://inversera.com";

const routes = [
  // Homepage
  {
    path: "/",
    priority: 1.0,
  },

  // Main pages
  {
    path: "/services/",
    priority: 0.9,
  },
  {
    path: "/industries/",
    priority: 0.9,
  },
  {
    path: "/why-inversera/",
    priority: 0.8,
  },
  {
    path: "/our-story/",
    priority: 0.7,
  },
  {
    path: "/careers/",
    priority: 0.7,
  },
  {
    path: "/contact-us/",
    priority: 0.9,
  },

  // Services
  {
    path: "/services/it-staffing-team-augmentation/",
    priority: 0.9,
  },
  {
    path: "/services/engineering-services/",
    priority: 0.9,
  },
  {
    path: "/services/managed-it-services/",
    priority: 0.9,
  },

  // Industries
  {
    path: "/industries/healthcare/",
    priority: 0.8,
  },
  {
    path: "/industries/insurance/",
    priority: 0.8,
  },

  // Legal pages
  {
    path: "/privacy/",
    priority: 0.3,
  },
  {
    path: "/terms/",
    priority: 0.3,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "daily",
    priority,
  }));
}
