/** Product branding — https://clea.no */
/** Transparent WebP assets in /public/logos — used for header and footer. */
export const BRAND_LOGOS = {
  wordmark: {
    dark: '/logos/clea-wordmark-black-v4.webp',
    light: '/logos/clea-wordmark-white-v4.webp',
  },
  mark: {
    dark: '/logos/clea-mark-black-v2.webp',
    light: '/logos/clea-mark-white-v2.webp',
  },
} as const;

/** Browser tab, home-screen and bookmark icons (the app icon: Clea on black). */
export const BRAND_ICONS = {
  ico: '/logos/favicon-v3.ico',
  svg: '/logos/favicon-v3.svg',
  png512: '/logos/icon-512-v3.png',
  apple: '/logos/apple-touch-icon-180-v3.png',
} as const;

/** Official social profiles (footer). */
export const BRAND_SOCIAL = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/clea.norge/' },
  { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@clea.no' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/clea-nor/' },
] as const;

export const BRAND = {
  name: 'Clea',
  wordmark: 'clea',
  domain: 'clea.no',
  siteUrl: 'https://www.clea.no',
  tagline: 'Mote og skjønnhet',
  heroTagline: [
    // Non-breaking spaces keep "1 000 000+" on one line.
    'Søk blant 1\u00a0000\u00a0000+ produkter',
    'med din AI-stylist',
  ] as const,
  title: 'Clea – Din AI-stylist for mote og skjønnhet',
  titleTemplate: '%s | Clea',
  description:
    'Clea er din personlige AI-stylist. Fortell hva du skal, og få forslag til klær, sko, vesker og skjønnhet blant 1 000 000+ produkter fra 15+ nettbutikker i Norge.',
} as const;
