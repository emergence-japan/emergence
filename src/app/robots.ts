import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/profile';

// Next.js metadata routes require a default export.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/test-form'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
