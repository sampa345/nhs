import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CookieConsentProvider } from '@/components/consent/CookieConsentContext';
import { CookieConsentBanner } from '@/components/consent/CookieConsentBanner';
import { GoogleTagsManager } from '@/components/consent/GoogleTagsManager';
import { CONSENT_MODE_DEFAULT_SCRIPT } from '@/lib/consent/config';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  buildJsonLdGraph,
  buildOrganizationNode,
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
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: 'NHS Pay & Salary Calculators 2026/27 | NHS Staff Calculator',
    template: '%s | NHS Staff Calculator',
  },
  description:
    'Free UK NHS salary, take-home pay, pension, overtime, shift enhancement, leave, and tax calculators updated for the 2026/2027 tax year.',
  verification: {
    google: 'YsEBIDbC1izroT0RSLcvKphjomj_dRRz-qIEXG_uZkA',
  },
  icons: {
    icon: [
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-144x144.png', sizes: '144x144', type: 'image/png' },
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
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

const FETCH_GUARD_INLINE_SCRIPT = `(function(){try{var t=window,d=Object.getOwnPropertyDescriptor(t,'fetch');if(!d){var p=Object.getPrototypeOf(t);while(p&&!d){d=Object.getOwnPropertyDescriptor(p,'fetch');p=Object.getPrototypeOf(p);}}if(d&&d.get&&!d.set){var og=d.get,ov,od=Object.getOwnPropertyDescriptor(t,'fetch');if(!od||od.configurable){Object.defineProperty(t,'fetch',{configurable:true,enumerable:Boolean(d.enumerable),get:function(){return ov!==undefined?ov:og.call(window);},set:function(fn){ov=fn;}});}}else if(d&&!d.get&&!d.set&&d.writable===false){var oVal=d.value,odd=Object.getOwnPropertyDescriptor(t,'fetch');if(!odd||odd.configurable){var ov2;Object.defineProperty(t,'fetch',{configurable:true,enumerable:Boolean(d.enumerable),get:function(){return ov2!==undefined?ov2:oVal;},set:function(fn){ov2=fn;}});}}t.addEventListener('error',function(ev){if(ev&&ev.filename&&ev.filename.indexOf('chrome-extension://')===0&&ev.message&&ev.message.indexOf('Cannot set property fetch')!==-1){ev.preventDefault();ev.stopImmediatePropagation();}},true);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: FETCH_GUARD_INLINE_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: CONSENT_MODE_DEFAULT_SCRIPT }} />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#2F3432]" suppressHydrationWarning>
        <CookieConsentProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#FFC800] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#2F3432] focus:shadow-lg"
          >
            Skip to main content
          </a>
          <JsonLd data={buildJsonLdGraph(buildOrganizationNode(), buildWebsiteNode())} />
          <SiteHeader />
          <main id="main-content" className="flex-1">{children}</main>
          <SiteFooter />
          <CookieConsentBanner />
          <GoogleTagsManager />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
