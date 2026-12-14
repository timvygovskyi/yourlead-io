// Options for the extra fields on the /video quote form.
// The API route checks submitted values against these same lists.
export const VIDEO_TRADES = [
  'Roofing',
  'Landscaping / hardscape',
  'HVAC',
  'Plumbing',
  'Renovation',
  'Other',
] as const;

// `slug` lets a package card or ?package=<slug> pre-select the package.
export const VIDEO_PACKAGES = [
  { slug: 'signature-shoot', label: 'Signature Shoot' },
  { slug: 'lead-engine', label: 'Lead Engine' },
  { slug: 'founding', label: 'Founding client spot' },
  { slug: 'not-sure', label: 'Not sure yet' },
] as const;

export type VideoPackageSlug = (typeof VIDEO_PACKAGES)[number]['slug'];

export const VIDEO_SHOOT_WINDOWS = ['Early morning', 'Evening', 'Saturday'] as const;

export const VIDEO_TRADE_LABELS: readonly string[] = VIDEO_TRADES;
export const VIDEO_PACKAGE_LABELS: readonly string[] = VIDEO_PACKAGES.map((p) => p.label);
export const VIDEO_SHOOT_WINDOW_LABELS: readonly string[] = VIDEO_SHOOT_WINDOWS;

// Event fired by a package card's button so the form can pre-select that package.
export const PACKAGE_PRESELECT_EVENT = 'quote:package';
