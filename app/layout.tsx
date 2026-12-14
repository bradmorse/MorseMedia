import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Inter } from 'next/font/google';
import './globals.css';
import './refinements.css';
import AnalyticsEvents from '@/components/AnalyticsEvents';
import { CartProvider } from '@/components/CartProvider';
import { Footer, Header } from '@/components/SiteChrome';
import MobileActionBar from '@/components/MobileActionBar';
import { storeIsOpen } from '@/lib/store-readiness';
import { shareImage } from '@/lib/seo';
import { areaServedSchema, business } from '@/data/business';
import { servicePages, servicePath } from '@/data/services';
import { PRINT_SHOP_ENABLED } from '@/data/features';
import { GA_ID } from '@/lib/analytics';

// Update 9.6: one typeface for every visitor. Before this the site borrowed whatever the device had —
// Helvetica Neue on Apple devices, Arial on Windows, Roboto on Android. Inter (the font on the business card
// and link-preview card) is self-hosted by next/font; the optical-size axis switches large titles to Inter's
// tighter display cut automatically.
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter', axes: ['opsz'] });

const printsNote = PRINT_SHOP_ENABLED ? ' — plus original fine-art prints' : '';

const siteUrl = 'https://www.morsemedia.co';
const homeShare = shareImage(); // Morse Media logo card

export const metadata: Metadata = {
  title: {
    default: 'Morse Media | Nashville Photography & Video',
    template: '%s | Morse Media',
  },
  description: `Nashville photographer and videographer Bradley Morse: brand, headshot, event and real estate photography, cinematic video and monthly content for Middle Tennessee businesses${printsNote}.`,
  metadataBase: new URL(siteUrl),
  applicationName: 'Morse Media',
  keywords: ['Nashville photographer', 'Nashville videographer', 'Nashville real estate photography', 'Nashville brand photography', 'Nashville headshots', 'Franklin TN photographer', 'Middle Tennessee video production', 'Nashville event photographer', 'Morse Media', 'Bradley Morse'],
  authors: [{ name: 'Bradley Morse', url: siteUrl }],
  creator: 'Bradley Morse',
  publisher: 'Morse Media',
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  openGraph: {
    title: 'Morse Media | Nashville Photography & Video',
    description: `Brand, real estate and event photography and cinematic video in Nashville and Middle Tennessee${printsNote}.`,
    type: 'website',
    siteName: 'Morse Media',
    url: '/',
    locale: 'en_US',
    images: [homeShare],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Morse Media | Nashville Photography & Video',
    description: `Brand, real estate and event photography and cinematic video in Nashville and Middle Tennessee${printsNote}.`,
    images: [homeShare.url],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0d1412',
  colorScheme: 'dark',
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${siteUrl}/#business`,
      name: 'Morse Media',
      url: siteUrl,
      logo: `${siteUrl}/images/morse-media-logo.png`,
      image: `${siteUrl}/images/og/autumn-overlook.jpg`,
      description: `A ${business.city} photography and video studio offering brand, headshot, event and real estate photography, video production and monthly content${PRINT_SHOP_ENABLED ? ', plus fine-art photography prints' : ''}.`,
      email: business.email,
      telephone: business.phone,
      founder: { '@id': `${siteUrl}/#bradley-morse` },
      address: { '@type': 'PostalAddress', addressLocality: business.city, addressRegion: business.stateCode, addressCountry: 'US' },
      areaServed: areaServedSchema(),
      // The Google Business Profile, so search engines connect the site and the Maps listing.
      sameAs: [business.google.profileUrl],
      hasMap: business.google.profileUrl,
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: business.email, telephone: business.phone, areaServed: 'US', availableLanguage: 'English' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Photography, video & website services',
        itemListElement: servicePages.map((service) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: service.name, url: siteUrl + servicePath(service.slug) },
        })),
      },
      knowsAbout: ['Commercial photography', 'Brand photography', 'Headshot photography', 'Event photography', 'Real estate photography', 'Real estate video', 'Video production', 'Corporate video production', 'Commercial video production', 'Social media video', 'Event video production', 'Videography', 'Small business website design', 'Web design', 'Local SEO', 'Fine art photography'],
      priceRange: '$$',
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#bradley-morse`,
      name: business.owner,
      jobTitle: 'Photographer and filmmaker',
      url: `${siteUrl}/about`,
      worksFor: { '@id': `${siteUrl}/#business` },
      homeLocation: { '@type': 'City', name: `${business.city}, ${business.stateCode}` },
      knowsAbout: ['Commercial photography', 'Brand photography', 'Real estate photography', 'Video production', 'Corporate video', 'Cinematography', 'Video editing'],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Morse Media',
      publisher: { '@id': `${siteUrl}/#business` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const storeOpen = storeIsOpen();
  return (
    <html lang="en-US" className={inter.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c') }}
        />
        <CartProvider>
          <Header storeOpen={storeOpen} />
          <main id="main-content">{children}</main>
          <Footer />
          <MobileActionBar />
        </CartProvider>
        {GA_ID && (
          <>
            {/* Google Analytics: the queue is set up straight away, but gtag.js itself loads once the page is idle
                so it never competes with the page for bandwidth. Page views and events wait in dataLayer until then. */}
            <Script id="ga-setup" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function gtag(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});`}
            </Script>
            <Script id="ga-gtag" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
            <AnalyticsEvents />
          </>
        )}
      </body>
    </html>
  );
}
