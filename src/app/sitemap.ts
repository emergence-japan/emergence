import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/profile';
import { services } from '@/lib/services';

const STATIC_PAGES: { path: string; priority: number }[] = [
  { path: '', priority: 1 },
  { path: '/profile', priority: 0.9 },
  { path: '/school-application', priority: 0.5 },
  { path: '/privacy', priority: 0.2 },
  { path: '/terms', priority: 0.2 },
  { path: '/legal', priority: 0.2 },
];

// Next.js metadata routes require a default export.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = STATIC_PAGES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    priority,
  }));
  const servicePages = Object.keys(services).map((slug) => ({
    url: `${SITE_URL}/services/${slug}`,
    lastModified,
    priority: 0.8,
  }));
  return [...pages, ...servicePages];
}
