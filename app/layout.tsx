import type { Metadata } from 'next';
import Script from 'next/script';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  buildOrganizationNode,
  buildStandaloneSchema,
  buildWebsiteNode,
  DEFAULT_OG_IMAGE,
  SITE_CONFIG,
} from '@/lib/seo/config';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: 'NHS Pay & Salary Calculators 2026/27 | NHS Staff Calculator',
    template: '%s | NHS Staff Calculator',
  },
  description:
    'Free UK NHS salary, take-home pay, pension, overtime, shift enhancement, leave, and tax calculators updated for the 2026/2027 tax year.',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.jpg', type: 'image/jpeg' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'NHS Pay & Salary Calculators 2026/27 | NHS Staff Calculator',
    description:
      'Free UK NHS salary, take-home pay, pension, overtime, shift enhancement, leave, and tax calculators updated for the 2026/2027 tax year.',
    url: `${SITE_CONFIG.domain}/`,
    siteName: SITE_CONFIG.name,
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: `${SITE_CONFIG.domain}${DEFAULT_OG_IMAGE.url}`,
        alt: DEFAULT_OG_IMAGE.alt,
        width: DEFAULT_OG_IMAGE.width,
        height: DEFAULT_OG_IMAGE.height,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NHS Pay & Salary Calculators 2026/27 | NHS Staff Calculator',
    description:
      'Calculate your NHS take-home pay, pension contributions, overtime, shift payments, and employment entitlements for 2026/2027.',
    images: [
      {
        url: `${SITE_CONFIG.domain}${DEFAULT_OG_IMAGE.url}`,
        alt: DEFAULT_OG_IMAGE.alt,
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#2F3432]" suppressHydrationWarning>
        <Script src="/fetch-guard.js" strategy="beforeInteractive" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#FFC800] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#2F3432] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <JsonLd data={buildStandaloneSchema(buildOrganizationNode())} />
        <JsonLd data={buildStandaloneSchema(buildWebsiteNode())} />
        <SiteHeader />
        <main id="main-content" className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
