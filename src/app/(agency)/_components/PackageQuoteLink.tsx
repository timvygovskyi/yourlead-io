'use client';

import { PACKAGE_PRESELECT_EVENT, type VideoPackageSlug } from '@/data/videoQuote';

// Scrolls to #quote (native anchor, no reload) and tells the /video form to pre-select this package.
export default function PackageQuoteLink({
  slug,
  children,
  className,
}: {
  slug: VideoPackageSlug;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href="#quote"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(PACKAGE_PRESELECT_EVENT, { detail: slug }))}
    >
      {children}
    </a>
  );
}
