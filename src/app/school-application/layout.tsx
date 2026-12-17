import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/profile';

export const metadata: Metadata = {
  alternates: { canonical: `${SITE_URL}/school-application` },
};

// Next.js layouts require a default export.
export default function SchoolApplicationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
